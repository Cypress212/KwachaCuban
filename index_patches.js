// Replacement helpers and patches for index.html
const ACCENT_PRESETS = {
    emerald: { light: '#059669', dark: '#34d399', softLight: 'rgba(5, 150, 105, 0.12)', softDark: 'rgba(52, 211, 153, 0.14)', inkLight: '#ffffff', inkDark: '#052e16' },
    indigo:  { light: '#4f46e5', dark: '#818cf8', softLight: 'rgba(79, 70, 229, 0.12)', softDark: 'rgba(129, 140, 248, 0.15)', inkLight: '#ffffff', inkDark: '#0f172a' },
    cyan:    { light: '#0891b2', dark: '#22d3ee', softLight: 'rgba(8, 145, 178, 0.12)', softDark: 'rgba(34, 211, 238, 0.14)', inkLight: '#ffffff', inkDark: '#042f2e' },
    amber:   { light: '#b45309', dark: '#f59e0b', softLight: 'rgba(180, 83, 9, 0.12)', softDark: 'rgba(245, 158, 11, 0.15)', inkLight: '#ffffff', inkDark: '#1c1917' },
    rose:    { light: '#e11d48', dark: '#fb7185', softLight: 'rgba(225, 29, 72, 0.12)', softDark: 'rgba(251, 113, 133, 0.14)', inkLight: '#ffffff', inkDark: '#1f0710' }
};

function adjustWalletBalance(walletName, delta) {
    const wName = walletBalances[walletName] !== undefined ? walletName : 'Cash';
    walletBalances[wName] = Math.max(0, Number(walletBalances[wName] || 0) + Number(delta || 0));
    safeSet('commander_v4_wallets', JSON.stringify(walletBalances));
}

function deleteHistoryItem(id) {
    const tx = entries.find(e => e.id === id);
    entries = entries.filter(e => e.id !== id);
    if (tx) adjustWalletBalance(tx.wallet || 'Cash', Number(tx.amt || 0));
    safeSet('commander_v4_ledger', JSON.stringify(entries));
    updateUI();
    showToast('Transaction removed');
}

function saveEditedTx() {
    const id = Number(document.getElementById('editTxId').value);
    const idx = entries.findIndex(e => e.id === id);
    if (idx === -1) return;
    const oldTx = entries[idx];
    const newAmt = parseFloat(document.getElementById('editTxAmt').value);
    if (isNaN(newAmt) || newAmt <= 0) {
        showToast('Enter a valid amount');
        return;
    }
    const newWallet = document.getElementById('editTxWallet').value || 'Cash';
    const dateStr = document.getElementById('editTxDate').value;
    let newTs = oldTx.timestamp;
    if (dateStr) {
        const p = dateStr.split('-').map(Number);
        if (p.length === 3) {
            const oldD = new Date(oldTx.timestamp);
            newTs = new Date(p[0], p[1] - 1, p[2], oldD.getHours(), oldD.getMinutes(), oldD.getSeconds()).getTime();
        }
    }
    adjustWalletBalance(oldTx.wallet || 'Cash', Number(oldTx.amt || 0));
    adjustWalletBalance(newWallet, -newAmt);
    entries[idx] = {
        ...oldTx,
        desc: document.getElementById('editTxDesc').value.trim() || 'General Item',
        amt: newAmt,
        category: document.getElementById('editTxCat').value || 'Other',
        wallet: newWallet,
        timestamp: newTs
    };
    entries.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    safeSet('commander_v4_ledger', JSON.stringify(entries));
    closeEditTxModal();
    updateUI();
    showToast('Transaction updated');
}

function confirmWipeData() {
    entries = [];
    incomeEntries = [];
    safeSet('commander_v4_ledger', '[]');
    safeSet('commander_v4_income', '[]');
    closeWipeModal();
    updateUI();
    showToast('All transaction history and top-ups wiped');
}

function exportToCSV() {
    if (entries.length === 0) {
        showToast('No history data to export');
        return;
    }
    let csvContent = 'Description,Category,Wallet,Amount (MK),Date\n';
    entries.forEach(e => {
        const desc = `"${String(e.desc || '').replace(/"/g, '""')}"`;
        const cat = `"${String(e.category || 'Other').replace(/"/g, '""')}"`;
        const wal = `"${String(e.wallet || 'Cash').replace(/"/g, '""')}"`;
        const dt = new Date(e.timestamp).toLocaleDateString();
        csvContent += `${desc},${cat},${wal},${e.amt},${dt}\n`;
    });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kwacha_cuban_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('CSV exported');
}
