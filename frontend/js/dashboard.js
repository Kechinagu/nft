// Dashboard Functions
document.addEventListener('DOMContentLoaded', async () => {
  requireAuth();

  // Load user data
  try {
    const userData = await api.dashboard.getUser();
    displayDashboard(userData);
  } catch (error) {
    notify.error('Failed to load dashboard');
  }

  // Tab switching
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabName = btn.dataset.tab;
      switchTab(tabName);
    });
  });

  // Investment Management
  const investmentForm = document.getElementById('investment-form');
  if (investmentForm) {
    investmentForm.addEventListener('submit', handleInvestmentSubmit);
    loadInvestmentPlans();
  }

  // Wallet Management
  const walletForm = document.getElementById('wallet-form');
  if (walletForm) {
    walletForm.addEventListener('submit', handleConnectWallet);
  }

  // Loan Management
  const loanForm = document.getElementById('loan-form');
  if (loanForm) {
    loanForm.addEventListener('submit', handleLoanApplication);
  }

  // Load initial data
  loadUserInvestments();
  loadUserLoans();
});

function displayDashboard(userData) {
  const statsContainer = document.querySelector('.stats-grid');
  if (statsContainer) {
    statsContainer.innerHTML = `
      <div class="stat-card">
        <div class="stat-label">Account Balance</div>
        <div class="stat-value">${formatCurrency(userData.balance)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Total Invested</div>
        <div class="stat-value">${formatCurrency(userData.totalInvested)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Total Returns</div>
        <div class="stat-value">${formatCurrency(userData.totalReturns)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Active Investments</div>
        <div class="stat-value">${userData.activeInvestments}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Total Loans</div>
        <div class="stat-value">${formatCurrency(userData.totalLoans)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">KYC Status</div>
        <div class="stat-value">${userData.kycVerified ? '✓ Verified' : 'Pending'}</div>
      </div>
    `;
  }

  // Update user info
  const userNameEl = document.querySelector('[data-user-name]');
  const userEmailEl = document.querySelector('[data-user-email]');
  if (userNameEl) userNameEl.textContent = userData.user.name;
  if (userEmailEl) userEmailEl.textContent = userData.user.email;
}

async function loadInvestmentPlans() {
  try {
    const data = await api.investments.getPlans();
    const plansContainer = document.getElementById('investment-plans');

    plansContainer.innerHTML = data.plans.map(plan => `
      <div class="plan-card" data-plan-id="${plan._id}">
        <div class="plan-name">${plan.name}</div>
        <div class="plan-return">${plan.dailyReturn}% Daily</div>
        <div class="plan-duration">${plan.duration} Days</div>
        <p class="card-text">${plan.description}</p>
        <p style="color: var(--text-secondary); font-size: 0.9rem;">
          Min: ${formatCurrency(plan.minInvestment)}<br>
          Total Return: ${plan.totalReturn}%
        </p>
        <button class="btn btn-primary" onclick="selectPlan('${plan._id}', ${plan.minInvestment})">
          Select Plan
        </button>
      </div>
    `).join('');
  } catch (error) {
    console.error('Failed to load plans:', error);
  }
}

function selectPlan(planId, minInvestment) {
  document.getElementById('plan-id').value = planId;
  document.getElementById('amount').min = minInvestment;
  document.querySelector('#investment-form').scrollIntoView({ behavior: 'smooth' });
  notify.info(`Minimum investment: ${formatCurrency(minInvestment)}`);
}

async function handleInvestmentSubmit(e) {
  e.preventDefault();
  const planId = document.getElementById('plan-id').value;
  const amount = parseFloat(document.getElementById('amount').value);

  if (!planId || !amount) {
    notify.error('Please select a plan and enter amount');
    return;
  }

  try {
    await api.investments.create({ planId, amount });
    notify.success('Investment created successfully!');
    e.target.reset();
    loadUserInvestments();
  } catch (error) {
    notify.error(error.message);
  }
}

async function loadUserInvestments() {
  try {
    const data = await api.investments.getMyInvestments();
    const container = document.getElementById('user-investments');

    if (data.investments.length === 0) {
      container.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">No investments yet</p>';
      return;
    }

    container.innerHTML = `
      <table class="table">
        <thead>
          <tr>
            <th>Plan</th>
            <th>Amount</th>
            <th>Daily Return</th>
            <th>Status</th>
            <th>Days Left</th>
            <th>Total Returns</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${data.investments.map(inv => `
            <tr>
              <td>${inv.planName}</td>
              <td>${formatCurrency(inv.amount)}</td>
              <td>${formatCurrency(inv.dailyReturn)}</td>
              <td><span class="badge badge-${inv.status}">${inv.status}</span></td>
              <td>${inv.daysCompleted}/${Math.floor((inv.endDate - inv.startDate) / (1000 * 60 * 60 * 24))}</td>
              <td style="color: var(--success);">${formatCurrency(inv.totalReturns)}</td>
              <td>
                <button class="btn btn-success" onclick="claimReturns('${inv._id}')" style="padding: 0.4rem 0.8rem; font-size: 0.85rem;">
                  Claim
                </button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } catch (error) {
    console.error('Failed to load investments:', error);
  }
}

async function claimReturns(investmentId) {
  try {
    const response = await api.investments.claimReturns({ investmentId });
    notify.success(`Claimed ${formatCurrency(response.amount)}`);
    loadUserInvestments();
  } catch (error) {
    notify.error(error.message);
  }
}

async function handleConnectWallet(e) {
  e.preventDefault();
  const walletAddress = document.getElementById('wallet-address').value;
  const chain = document.getElementById('chain').value;

  try {
    await api.wallet.connect({ walletAddress, chain });
    notify.success('Wallet connected successfully!');
    e.target.reset();
  } catch (error) {
    notify.error(error.message);
  }
}

async function handleLoanApplication(e) {
  e.preventDefault();
  const amount = parseFloat(document.getElementById('loan-amount').value);
  const duration = parseInt(document.getElementById('loan-duration').value);
  const interestRate = parseFloat(document.getElementById('interest-rate').value);

  try {
    await api.loans.apply({ amount, duration, interestRate, currency: 'USD' });
    notify.success('Loan application submitted!');
    e.target.reset();
    loadUserLoans();
  } catch (error) {
    notify.error(error.message);
  }
}

async function loadUserLoans() {
  try {
    const data = await api.loans.getMyLoans();
    const container = document.getElementById('user-loans');

    if (data.loans.length === 0) {
      container.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">No loans</p>';
      return;
    }

    container.innerHTML = `
      <table class="table">
        <thead>
          <tr>
            <th>Amount</th>
            <th>Interest Rate</th>
            <th>Monthly Payment</th>
            <th>Paid Amount</th>
            <th>Remaining</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${data.loans.map(loan => `
            <tr>
              <td>${formatCurrency(loan.amount)}</td>
              <td>${loan.interestRate}%</td>
              <td>${formatCurrency(loan.monthlyPayment)}</td>
              <td>${formatCurrency(loan.paidAmount)}</td>
              <td>${formatCurrency(loan.remainingAmount)}</td>
              <td><span class="badge badge-${loan.status}">${loan.status}</span></td>
              <td>
                <button class="btn btn-success" onclick="payLoan('${loan._id}', ${loan.monthlyPayment})" style="padding: 0.4rem 0.8rem; font-size: 0.85rem;">
                  Pay
                </button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } catch (error) {
    console.error('Failed to load loans:', error);
  }
}

async function payLoan(loanId, amount) {
  try {
    await api.loans.pay({ loanId, amount });
    notify.success('Loan payment processed!');
    loadUserLoans();
  } catch (error) {
    notify.error(error.message);
  }
}

function switchTab(tabName) {
  // Hide all tabs
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.remove('active');
  });

  // Deactivate all buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  // Show selected tab
  const selectedTab = document.getElementById(`tab-${tabName}`);
  if (selectedTab) {
    selectedTab.classList.add('active');
  }

  // Activate selected button
  const selectedBtn = document.querySelector(`[data-tab="${tabName}"]`);
  if (selectedBtn) {
    selectedBtn.classList.add('active');
  }
}
