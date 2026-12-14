import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Receipt,
  CheckCircle2,
  Clock,
  XCircle,
  DollarSign,
  Search,
  RotateCcw,
  Eye,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertCircle,
  X,
  CreditCard,
  Smartphone,
  Building2,
  Sparkles,
} from 'lucide-react';
import { BorderBeam } from '../components/ui/border-beam';
import apiClient from '../services/apiClient';

const STATUS_STYLES = {
  Successful: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
  Pending: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
  Failed: 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30',
  Refunded: 'bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30',
};

function MethodIcon({ method }) {
  if (method === 'UPI') return <Smartphone className="w-3.5 h-3.5 text-[#76ABAE]" />;
  if (method === 'NetBanking') return <Building2 className="w-3.5 h-3.5 text-[#76ABAE]" />;
  return <CreditCard className="w-3.5 h-3.5 text-[#76ABAE]" />;
}

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    totalTransactions: 0,
    successfulCount: 0,
    pendingCount: 0,
    failedCount: 0,
    totalRevenue: 0,
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });

  // Search & Filter State
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [type, setType] = useState('All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [sortBy, setSortBy] = useState('date_desc');
  const [page, setPage] = useState(1);

  // UI State
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedTx, setSelectedTx] = useState(null);
  const [copiedId, setCopiedId] = useState(false);
  const [refundingId, setRefundingId] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, kind = 'success') => {
    setToast({ message, kind });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await apiClient.getTransactions({
        search,
        status,
        type,
        startDate,
        endDate,
        sortBy,
        page,
        limit: 10,
      });
      setTransactions(data.transactions || []);
      if (data.summary) setSummary(data.summary);
      if (data.pagination) setPagination(data.pagination);
    } catch (err) {
      setError(err.message || 'Failed to load transactions.');
    } finally {
      setLoading(false);
    }
  }, [search, status, type, startDate, endDate, sortBy, page]);

  useEffect(() => {
    const t = setTimeout(() => {
      fetchTransactions();
    }, 200);
    return () => clearTimeout(t);
  }, [fetchTransactions]);

  const handleResetFilters = () => {
    setSearch('');
    setStatus('All');
    setType('All');
    setStartDate('');
    setEndDate('');
    setSortBy('date_desc');
    setPage(1);
  };

  const handleCopyId = async (id) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(true);
      showToast('Transaction ID copied to clipboard.');
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      showToast('Could not copy Transaction ID.', 'error');
    }
  };

  const handleRefund = async (tx) => {
    setRefundingId(tx._id || tx.transactionId);
    try {
      const res = await apiClient.refundTransaction(tx._id || tx.transactionId);
      showToast(`Transaction ${tx.transactionId} marked as Refunded.`);
      if (selectedTx && selectedTx.transactionId === tx.transactionId) {
        setSelectedTx(res.transaction);
      }
      fetchTransactions();
    } catch (err) {
      showToast(err.message || 'Refund failed.', 'error');
    } finally {
      setRefundingId(null);
    }
  };

  const formatDateTime = (iso) => {
    if (!iso) return '--';
    return new Date(iso).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const summaryCards = [
    {
      label: 'Total Transactions',
      value: summary.totalTransactions,
      sub: 'All recorded events',
      icon: Receipt,
      accent: 'text-[#76ABAE] bg-[#76ABAE]/15',
    },
    {
      label: 'Successful',
      value: summary.successfulCount,
      sub: 'Completed payments',
      icon: CheckCircle2,
      accent: 'text-emerald-500 bg-emerald-500/15',
    },
    {
      label: 'Pending',
      value: summary.pendingCount,
      sub: 'Awaiting confirmation',
      icon: Clock,
      accent: 'text-amber-500 bg-amber-500/15',
    },
    {
      label: 'Failed',
      value: summary.failedCount,
      sub: 'Declined / errored',
      icon: XCircle,
      accent: 'text-rose-500 bg-rose-500/15',
    },
    {
      label: 'Total Revenue',
      value: `$${Number(summary.totalRevenue || 0).toFixed(2)}`,
      sub: 'Processed (Successful)',
      icon: DollarSign,
      accent: 'text-sky-500 bg-sky-500/15',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-2xl shadow-xl border text-xs font-bold flex items-center gap-2 ${
            toast.kind === 'error'
              ? 'bg-rose-600 text-white border-rose-400'
              : 'bg-slate-900 text-white border-[#76ABAE]/40'
          }`}
        >
          {toast.kind === 'error' ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4 text-[#76ABAE]" />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#76ABAE] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Billing &amp; Ledger
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-[#EEEEEE] mt-0.5">
            Transaction Management
          </h1>
          <p className="text-xs text-slate-500 dark:text-[#EEEEEE]/60 mt-0.5">
            Monitor payments, subscriptions, refunds, and transaction receipts in real time.
          </p>
        </div>

        <Link
          to="/payment?plan=pro"
          className="px-4 py-2 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold text-xs inline-flex items-center gap-1.5 self-start sm:self-auto shadow-sm transition-all"
        >
          <CreditCard className="w-4 h-4" />
          <span>New Checkout</span>
        </Link>
      </div>

      {/* 5 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#31363F]/75 border border-slate-200 dark:border-[#76ABAE]/20 p-4 shadow-sm hover:shadow-md transition-all"
            >
              <BorderBeam size={90} duration={10} borderWidth={1} colorFrom="#76ABAE" colorTo="#9ECDD0" />
              <div className="flex items-center justify-between mb-2 relative z-10">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                  {card.label}
                </span>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${card.accent}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-[#EEEEEE] relative z-10">
                {card.value}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5 relative z-10">{card.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Search & Filters Bar */}
      <div className="rounded-2xl bg-white dark:bg-[#31363F]/75 border border-slate-200 dark:border-[#76ABAE]/20 p-4 shadow-sm space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search */}
          <div className="md:col-span-4 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by Transaction ID or User Name..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-[#EEEEEE] focus:outline-none focus:border-[#76ABAE]"
            />
          </div>

          {/* Status */}
          <div className="md:col-span-2">
            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-[#EEEEEE] focus:outline-none"
            >
              <option value="All">Status: All</option>
              <option value="Successful">Successful</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
              <option value="Refunded">Refunded</option>
            </select>
          </div>

          {/* Type */}
          <div className="md:col-span-2">
            <select
              value={type}
              onChange={(e) => {
                setType(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-[#EEEEEE] focus:outline-none"
            >
              <option value="All">Type: All</option>
              <option value="Subscription">Subscription</option>
              <option value="Upgrade">Upgrade</option>
              <option value="Renewal">Renewal</option>
              <option value="Refund">Refund</option>
            </select>
          </div>

          {/* Sort */}
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-[#EEEEEE] focus:outline-none"
            >
              <option value="date_desc">Sort: Newest</option>
              <option value="date_asc">Sort: Oldest</option>
              <option value="amount_desc">Amount: High → Low</option>
              <option value="amount_asc">Amount: Low → High</option>
            </select>
          </div>

          {/* Reset */}
          <div className="md:col-span-2">
            <button
              type="button"
              onClick={handleResetFilters}
              className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-xs font-bold text-slate-600 dark:text-slate-300 flex items-center justify-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Date Range */}
        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
          <span className="font-semibold text-slate-500 dark:text-slate-400">Date Range:</span>
          <input
            type="date"
            value={startDate}
            onChange={(e) => {
              setStartDate(e.target.value);
              setPage(1);
            }}
            className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-white/10 text-xs text-slate-700 dark:text-[#EEEEEE]"
          />
          <span className="text-slate-400">to</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => {
              setEndDate(e.target.value);
              setPage(1);
            }}
            className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#222831] border border-slate-200 dark:border-white/10 text-xs text-slate-700 dark:text-[#EEEEEE]"
          />
        </div>
      </div>

      {/* Transaction History Table */}
      <div className="rounded-2xl bg-white dark:bg-[#31363F]/75 border border-slate-200 dark:border-[#76ABAE]/20 shadow-sm overflow-hidden">
        {error && (
          <div className="p-4 m-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              onClick={fetchTransactions}
              className="px-3 py-1 rounded-lg bg-rose-500 text-white font-bold text-[11px]"
            >
              Retry
            </button>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-[#222831]/60 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-3 px-4">Transaction ID</th>
                <th className="py-3 px-4">User Name</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Method</th>
                <th className="py-3 px-4">Date &amp; Time</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5 text-xs">
              {loading ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-slate-400">
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin text-[#76ABAE]" />
                      <span>Loading transactions...</span>
                    </div>
                  </td>
                </tr>
              ) : transactions.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-14 text-center text-slate-400 space-y-2">
                    <Receipt className="w-8 h-8 mx-auto opacity-40" />
                    <p className="font-semibold text-slate-600 dark:text-slate-300">
                      No transactions found
                    </p>
                    <p className="text-[11px]">
                      Try adjusting your filters or complete a checkout on the Payment page.
                    </p>
                  </td>
                </tr>
              ) : (
                transactions.map((tx) => (
                  <tr
                    key={tx._id || tx.transactionId}
                    onClick={() => setSelectedTx(tx)}
                    className="hover:bg-slate-50 dark:hover:bg-[#222831]/50 transition-colors cursor-pointer"
                  >
                    <td className="py-3 px-4 font-mono font-bold text-[#76ABAE] whitespace-nowrap">
                      {tx.transactionId}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900 dark:text-[#EEEEEE]">
                        {tx.userName}
                      </div>
                      <div className="text-[11px] text-slate-400">{tx.userEmail}</div>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {tx.type}
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300 max-w-[220px] truncate">
                      {tx.description}
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-900 dark:text-[#EEEEEE] whitespace-nowrap">
                      ${Number(tx.amount).toFixed(2)}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                        <MethodIcon method={tx.paymentMethod} />
                        <span>{tx.paymentMethod}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {formatDateTime(tx.createdAt)}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                          STATUS_STYLES[tx.status] || STATUS_STYLES.Pending
                        }`}
                      >
                        {tx.status}
                      </span>
                    </td>
                    <td
                      className="py-3 px-4 text-right whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedTx(tx)}
                          title="View Details"
                          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 text-slate-500 dark:text-slate-300 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {tx.status === 'Successful' && (
                          <button
                            type="button"
                            onClick={() => handleRefund(tx)}
                            disabled={refundingId === (tx._id || tx.transactionId)}
                            title="Issue Refund"
                            className="p-1.5 rounded-lg hover:bg-sky-500/15 text-sky-500 disabled:opacity-50 transition-colors"
                          >
                            {refundingId === (tx._id || tx.transactionId) ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <RotateCcw className="w-4 h-4" />
                            )}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span>
            Showing page <strong>{pagination.page}</strong> of <strong>{pagination.totalPages}</strong> (
            {pagination.total} total)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={pagination.page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-white/5 flex items-center gap-1 font-semibold"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-white/5 flex items-center gap-1 font-semibold"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Transaction Details Modal */}
      {selectedTx && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setSelectedTx(null)}
        >
          <div
            className="max-w-lg w-full rounded-3xl bg-white dark:bg-[#222831] border border-[#76ABAE]/30 p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#76ABAE]">
                  Transaction Details
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <h3 className="text-lg font-mono font-black text-slate-900 dark:text-[#EEEEEE]">
                    {selectedTx.transactionId}
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleCopyId(selectedTx.transactionId)}
                    className="p-1.5 rounded-lg bg-slate-100 dark:bg-[#31363F] hover:text-[#76ABAE] transition-colors"
                    title="Copy Transaction ID"
                  >
                    {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTx(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl bg-slate-50 dark:bg-[#31363F]/60 border border-slate-200 dark:border-white/10 p-4 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Status</span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                    STATUS_STYLES[selectedTx.status] || STATUS_STYLES.Pending
                  }`}
                >
                  {selectedTx.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">User</span>
                <span className="font-semibold text-slate-900 dark:text-[#EEEEEE]">
                  {selectedTx.userName} ({selectedTx.userEmail})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Amount</span>
                <span className="font-extrabold text-sm text-[#76ABAE]">
                  ${Number(selectedTx.amount).toFixed(2)} {selectedTx.currency || 'USD'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Type &amp; Description</span>
                <span className="font-medium text-slate-800 dark:text-slate-200 text-right">
                  {selectedTx.type} — {selectedTx.description}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Payment Method</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {selectedTx.metadata?.paymentDetail || selectedTx.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Order Reference</span>
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                  {selectedTx.orderRef}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Date &amp; Timestamp</span>
                <span className="text-slate-800 dark:text-slate-200">
                  {formatDateTime(selectedTx.createdAt)}
                </span>
              </div>
              {selectedTx.metadata?.promoCode && (
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Promo Code</span>
                  <span className="font-mono text-emerald-500 font-bold">
                    {selectedTx.metadata.promoCode} (-${Number(selectedTx.metadata.discountAmount || 0).toFixed(2)})
                  </span>
                </div>
              )}
              {selectedTx.metadata?.tax !== undefined && (
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Tax (GST)</span>
                  <span className="text-slate-800 dark:text-slate-200">
                    ${Number(selectedTx.metadata.tax).toFixed(2)}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-1">
              {selectedTx.status === 'Successful' && (
                <button
                  type="button"
                  onClick={() => handleRefund(selectedTx)}
                  disabled={refundingId === (selectedTx._id || selectedTx.transactionId)}
                  className="px-4 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 text-sky-500 font-bold text-xs flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Issue Refund</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedTx(null)}
                className="px-4 py-2 rounded-xl bg-[#76ABAE] hover:bg-[#68989b] text-[#222831] font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
