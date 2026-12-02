import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { mergeBranches } from './ledger-model.js';

export default function MergeLabelOptions({ row, onChange }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const selected = row.merge_labels || [];

  async function toggle(label) {
    if (saving) return;
    setSaving(true);
    setError('');
    try {
      await onChange(row, label, !selected.includes(label));
    } catch (reason) {
      setError(reason.message || '标签保存失败，请重试。');
    } finally {
      setSaving(false);
    }
  }

  return <div className="ledger-merge-options" role="group" aria-label="已合入" aria-busy={saving}>
    <span aria-hidden="true">已合入</span>
    <div className="ledger-merge-chips">
      {mergeBranches.map(label => <button key={label} type="button" aria-pressed={selected.includes(label)}
        aria-disabled={saving} onClick={() => toggle(label)}>
        {selected.includes(label) && <Check size={12} aria-hidden="true"/>}
        {label}
      </button>)}
    </div>
    {error && <p role="alert">{error}</p>}
  </div>;
}
