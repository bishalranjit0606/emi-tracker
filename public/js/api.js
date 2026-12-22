import { proofObjectPath, sha256Hex } from './proof.js';

function mapPayment(row) {
  return {
    id: row.id,
    amount: Number(row.amount),
    date: row.payment_date,
    remark: row.remarks ?? '',
    status: row.status,
    createdAt: row.created_at,
    createdBy: row.created_by,
    updatedAt: row.updated_at,
    proofPath: row.proof_path,
    proofMimeType: row.proof_mime_type,
    proofSize: row.proof_size,
    proofSha256: row.proof_sha256,
    acceptedAt: row.accepted_at,
    acceptedBy: row.accepted_by,
    revision: row.revision,
  };
}

export async function loadLedger(supabase) {
  const [
    { data: settings, error: settingsError },
    { data: payments, error: paymentsError },
  ] = await Promise.all([
    supabase
      .from('settings')
      .select('total_payable, payable_locked')
      .eq('id', 1)
      .maybeSingle(),
    supabase
      .from('payments')
      .select(
        'id, amount, payment_date, remarks, status, created_at, created_by, updated_at, proof_path, proof_mime_type, proof_size, proof_sha256, accepted_at, accepted_by, revision',
      )
      .order('payment_date', { ascending: false }),
  ]);

  if (settingsError) {
    throw settingsError;
  }
  if (paymentsError) {
    throw paymentsError;
  }

  return {
    label: 'Live repayment ledger',
    totalPayable:
      settings?.total_payable == null ? null : Number(settings.total_payable),
    payableLocked: Boolean(settings?.payable_locked),
    payments: (payments ?? []).map(mapPayment),
  };
}

export async function savePayable(supabase, totalPayable) {
  const { data, error } = await supabase
    .from('settings')
    .update({ total_payable: totalPayable })
    .eq('id', 1)
    .select('total_payable, payable_locked')
    .maybeSingle();

  if (error || !data) {
    throw error ?? new Error('Total payable could not be saved.');
  }
  return data;
}

async function uploadProof(supabase, paymentId, file, mimeType, bytes) {
  const path = proofObjectPath(paymentId, mimeType);
  const { error } = await supabase.storage.from('payment-proofs').upload(path, file, {
    contentType: mimeType,
    upsert: false,
  });
  if (error) {
    throw error;
  }
  return {
    path,
    mimeType,
    size: file.size,
    sha256: await sha256Hex(bytes),
  };
}

export async function createPayment(
  supabase,
  { amount, date, remark, file, mimeType, bytes },
) {
  const paymentId = crypto.randomUUID();
  const uploaded = await uploadProof(supabase, paymentId, file, mimeType, bytes);
  const { data, error } = await supabase
    .from('payments')
    .insert({
      id: paymentId,
      amount,
      payment_date: date,
      remarks: remark || null,
      proof_path: uploaded.path,
      proof_mime_type: uploaded.mimeType,
      proof_size: uploaded.size,
      proof_sha256: uploaded.sha256,
    })
    .select(
      'id, amount, payment_date, remarks, status, created_at, created_by, updated_at, proof_path, proof_mime_type, proof_size, proof_sha256, accepted_at, accepted_by, revision',
    )
    .maybeSingle();

  if (error || !data) {
    throw error ?? new Error('Payment could not be saved.');
  }
  return mapPayment(data);
}

// If upload succeeds and the payment insert fails, the unused object is kept.
// Deleting it could race with a later accepted proof.

export async function updatePendingPayment(
  supabase,
  payment,
  { amount, date, remark, file, mimeType, bytes },
) {
  const patch = {
    amount,
    payment_date: date,
    remarks: remark || null,
  };

  if (file) {
    const uploaded = await uploadProof(supabase, payment.id, file, mimeType, bytes);
    patch.proof_path = uploaded.path;
    patch.proof_mime_type = uploaded.mimeType;
    patch.proof_size = uploaded.size;
    patch.proof_sha256 = uploaded.sha256;
  }

  const { data, error } = await supabase
    .from('payments')
    .update(patch)
    .eq('id', payment.id)
    .eq('status', 'pending')
    .eq('revision', payment.revision)
    .select(
      'id, amount, payment_date, remarks, status, created_at, created_by, updated_at, proof_path, proof_mime_type, proof_size, proof_sha256, accepted_at, accepted_by, revision',
    )
    .maybeSingle();

  if (error || !data) {
    throw error ?? new Error('This payment changed. Refresh and try again.');
  }

  return mapPayment(data);
}

export async function deletePendingPayment(supabase, payment) {
  const { data, error } = await supabase
    .from('payments')
    .delete()
    .eq('id', payment.id)
    .eq('status', 'pending')
    .select('id');

  if (error) {
    throw error;
  }
  if (!data?.length) {
    throw new Error('This payment could not be deleted.');
  }
}

export async function acceptPayment(supabase, payment) {
  const { data, error } = await supabase.rpc('accept_payment', {
    p_payment_id: payment.id,
    p_revision: payment.revision,
  });

  if (error) {
    throw error;
  }
  return mapPayment(Array.isArray(data) ? data[0] : data);
}

export async function signedProofUrl(supabase, path) {
  const { data, error } = await supabase.storage
    .from('payment-proofs')
    .createSignedUrl(path, 60);

  if (error || !data?.signedUrl) {
    throw error ?? new Error('Screenshot could not be opened.');
  }
  return data.signedUrl;
}
