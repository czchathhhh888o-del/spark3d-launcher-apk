import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Printer, RotateCcw, Trash2 } from 'lucide-react';

interface InvoiceItem {
  id: string;
  description: string;
  qty: number;
  unitPrice: number;
}

interface InvoiceState {
  businessName: string;
  businessContact: string;
  clientName: string;
  clientContact: string;
  invoiceNumber: string;
  issueDate: string;
  currency: 'PKR' | 'USD' | 'AED' | 'GBP';
  taxPercent: number;
  discountPercent: number;
  notes: string;
  items: InvoiceItem[];
}

const STORAGE_KEY = 'kaamtool_invoice_draft_v1';

function createDefaultInvoice(): InvoiceState {
  const today = new Date().toISOString().split('T')[0];
  return {
    businessName: 'Al-Noor Digital Services',
    businessContact: 'hello@example.pk · +92 300 0000000',
    clientName: 'Bilal Traders',
    clientContact: 'Lahore, Pakistan',
    invoiceNumber: 'INV-1042',
    issueDate: today,
    currency: 'PKR',
    taxPercent: 0,
    discountPercent: 0,
    notes: 'Payment due within 7 days via Bank Transfer or EasyPaisa/JazzCash.',
    items: [
      { id: 'item-1', description: 'Website Setup & SEO Optimization', qty: 1, unitPrice: 25000 },
      { id: 'item-2', description: 'Logo & Social Media Banner Pack', qty: 2, unitPrice: 4500 },
    ],
  };
}

function loadInvoiceDraft(): InvoiceState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultInvoice();
    const parsed = JSON.parse(raw) as Partial<InvoiceState>;
    if (!parsed || !Array.isArray(parsed.items) || parsed.items.length === 0) {
      return createDefaultInvoice();
    }
    return { ...createDefaultInvoice(), ...parsed };
  } catch {
    return createDefaultInvoice();
  }
}

export function InvoiceMakerTool() {
  const [invoice, setInvoice] = useState<InvoiceState>(() => loadInvoiceDraft());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(invoice));
    } catch {
      // Ignore storage quota issues
    }
  }, [invoice]);

  const totals = useMemo(() => {
    const subtotal = invoice.items.reduce(
      (sum, item) => sum + Math.max(0, item.qty) * Math.max(0, item.unitPrice),
      0
    );
    const discountAmount = subtotal * (Math.max(0, Math.min(100, invoice.discountPercent)) / 100);
    const taxableBase = Math.max(0, subtotal - discountAmount);
    const taxAmount = taxableBase * (Math.max(0, Math.min(100, invoice.taxPercent)) / 100);
    const grandTotal = taxableBase + taxAmount;

    return {
      subtotal: Math.round(subtotal),
      discountAmount: Math.round(discountAmount),
      taxAmount: Math.round(taxAmount),
      grandTotal: Math.round(grandTotal),
    };
  }, [invoice.items, invoice.discountPercent, invoice.taxPercent]);

  function updateItem(id: string, patch: Partial<InvoiceItem>) {
    setInvoice((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  }

  function addItem() {
    setInvoice((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: `item-${Date.now()}`,
          description: 'Additional Service or Product',
          qty: 1,
          unitPrice: 1000,
        },
      ],
    }));
  }

  function removeItem(id: string) {
    setInvoice((prev) => ({
      ...prev,
      items: prev.items.length > 1 ? prev.items.filter((item) => item.id !== id) : prev.items,
    }));
  }

  function formatMoney(amount: number): string {
    return `${invoice.currency} ${amount.toLocaleString('en-US')}`;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            Free Invoice &amp; PDF Bill Maker
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Build clean itemized bills in PKR or USD and print or save directly as PDF.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setInvoice(createDefaultInvoice())}
            className="min-h-[40px] px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[40px] px-4 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Print / Save PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Editor Controls (hidden in print) */}
        <div className="xl:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 print:hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Your Business Name
              </label>
              <input
                type="text"
                value={invoice.businessName}
                onChange={(e) => setInvoice({ ...invoice, businessName: e.target.value })}
                className="w-full min-h-[38px] px-3 text-sm bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Business Phone / Email
              </label>
              <input
                type="text"
                value={invoice.businessContact}
                onChange={(e) => setInvoice({ ...invoice, businessContact: e.target.value })}
                className="w-full min-h-[38px] px-3 text-sm bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Bill To (Client)
              </label>
              <input
                type="text"
                value={invoice.clientName}
                onChange={(e) => setInvoice({ ...invoice, clientName: e.target.value })}
                className="w-full min-h-[38px] px-3 text-sm bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Client City / Phone
              </label>
              <input
                type="text"
                value={invoice.clientContact}
                onChange={(e) => setInvoice({ ...invoice, clientContact: e.target.value })}
                className="w-full min-h-[38px] px-3 text-sm bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Invoice #
              </label>
              <input
                type="text"
                value={invoice.invoiceNumber}
                onChange={(e) => setInvoice({ ...invoice, invoiceNumber: e.target.value })}
                className="w-full min-h-[38px] px-3 text-sm font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Date</label>
              <input
                type="date"
                value={invoice.issueDate}
                onChange={(e) => setInvoice({ ...invoice, issueDate: e.target.value })}
                className="w-full min-h-[38px] px-2.5 text-sm font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Currency
              </label>
              <select
                value={invoice.currency}
                onChange={(e) =>
                  setInvoice({
                    ...invoice,
                    currency: e.target.value as InvoiceState['currency'],
                  })
                }
                className="w-full min-h-[38px] px-2.5 text-sm bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              >
                <option value="PKR">PKR</option>
                <option value="USD">USD</option>
                <option value="AED">AED</option>
                <option value="GBP">GBP</option>
              </select>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                Line Items
              </span>
              <button
                type="button"
                onClick={addItem}
                className="text-xs font-semibold text-[#1E40AF] dark:text-sky-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Item
              </button>
            </div>

            <div className="space-y-2">
              {invoice.items.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-12 gap-2 items-center p-2 bg-slate-50 dark:bg-slate-950/60 rounded-lg border border-slate-200 dark:border-slate-800"
                >
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateItem(item.id, { description: e.target.value })}
                    placeholder="Description"
                    className="col-span-6 min-h-[34px] px-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded"
                  />
                  <input
                    type="number"
                    min={1}
                    value={item.qty}
                    onChange={(e) =>
                      updateItem(item.id, { qty: Math.max(1, Number(e.target.value) || 1) })
                    }
                    className="col-span-2 min-h-[34px] px-2 text-xs font-mono-num bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded"
                  />
                  <input
                    type="number"
                    min={0}
                    value={item.unitPrice}
                    onChange={(e) =>
                      updateItem(item.id, { unitPrice: Math.max(0, Number(e.target.value) || 0) })
                    }
                    className="col-span-3 min-h-[34px] px-2 text-xs font-mono-num bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded"
                  />
                  <button
                    type="button"
                    aria-label="Remove item"
                    onClick={() => removeItem(item.id)}
                    disabled={invoice.items.length <= 1}
                    className="col-span-1 flex items-center justify-center text-slate-400 hover:text-red-600 disabled:opacity-30 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Discount (%)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={invoice.discountPercent}
                onChange={(e) =>
                  setInvoice({
                    ...invoice,
                    discountPercent: Math.max(0, Math.min(100, Number(e.target.value) || 0)),
                  })
                }
                className="w-full min-h-[38px] px-3 text-sm font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Tax / GST (%)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={invoice.taxPercent}
                onChange={(e) =>
                  setInvoice({
                    ...invoice,
                    taxPercent: Math.max(0, Math.min(100, Number(e.target.value) || 0)),
                  })
                }
                className="w-full min-h-[38px] px-3 text-sm font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Payment Notes
            </label>
            <textarea
              rows={2}
              value={invoice.notes}
              onChange={(e) => setInvoice({ ...invoice, notes: e.target.value })}
              className="w-full p-2.5 text-xs bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
            />
          </div>
        </div>

        {/* Printable Invoice Preview */}
        <div className="xl:col-span-7 bg-white text-slate-900 border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6 shadow-sm print:border-0 print:shadow-none print:p-0">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 pb-5">
            <div className="space-y-1">
              <h3 className="font-display text-xl font-bold text-slate-900">
                {invoice.businessName || 'Business Name'}
              </h3>
              <p className="text-xs text-slate-500">{invoice.businessContact}</p>
            </div>
            <div className="sm:text-right space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1E40AF]">
                Invoice
              </p>
              <p className="font-mono-num text-sm font-bold text-slate-900">
                {invoice.invoiceNumber}
              </p>
              <p className="font-mono-num text-xs text-slate-500">Issued: {invoice.issueDate}</p>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Bill To
            </p>
            <p className="text-sm font-semibold text-slate-900">{invoice.clientName}</p>
            <p className="text-xs text-slate-600">{invoice.clientContact}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-2 pr-3">Description</th>
                  <th className="py-2 px-3 text-right">Qty</th>
                  <th className="py-2 px-3 text-right">Rate</th>
                  <th className="py-2 pl-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {invoice.items.map((item) => (
                  <tr key={item.id}>
                    <td className="py-2.5 pr-3 text-slate-800">{item.description || 'Item'}</td>
                    <td className="py-2.5 px-3 text-right font-mono-num text-slate-700">
                      {item.qty}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono-num text-slate-700">
                      {formatMoney(item.unitPrice)}
                    </td>
                    <td className="py-2.5 pl-3 text-right font-mono-num font-semibold text-slate-900">
                      {formatMoney(item.qty * item.unitPrice)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-t border-slate-200 pt-5">
            <div className="max-w-sm space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Notes
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">{invoice.notes}</p>
            </div>

            <div className="w-full sm:w-64 space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-mono-num">{formatMoney(totals.subtotal)}</span>
              </div>
              {totals.discountAmount > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>Discount ({invoice.discountPercent}%)</span>
                  <span className="font-mono-num">- {formatMoney(totals.discountAmount)}</span>
                </div>
              )}
              {totals.taxAmount > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>Tax ({invoice.taxPercent}%)</span>
                  <span className="font-mono-num">{formatMoney(totals.taxAmount)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
                <span>Total Due</span>
                <span className="font-mono-num text-[#1E40AF]">
                  {formatMoney(totals.grandTotal)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
