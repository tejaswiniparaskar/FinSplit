import React, { useState } from 'react'
import {
  Wallet,
  Users,
  PieChart,
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
  Send,
  Bell,
  TrendingUp,
  Layers,
  Percent,
  List,
  X
} from 'lucide-react'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const [walletBalance, setWalletBalance] = useState(1250.50)
  const [totalYouOwe, setTotalYouOwe] = useState(120.00)
  const [totalYouAreOwed, setTotalYouAreOwed] = useState(340.00)

  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false)

  const [groups, setGroups] = useState([
    {
      id: 1,
      name: 'Roommates',
      members: ['You', 'Alex', 'Sam'],
      balance: 220.00,
      type: 'owed'
    },
    {
      id: 2,
      name: 'Trip to Goa',
      members: ['You', 'Chris', 'Meghan', 'Ryan'],
      balance: 120.00,
      type: 'owe'
    }
  ])

  const [selectedGroup, setSelectedGroup] = useState(groups[0])

  const [transactions, setTransactions] = useState([
    {
      id: 1,
      description: 'Loaded via Stripe',
      amount: 500.00,
      date: 'Today, 2:30 PM',
      positive: true
    },
    {
      id: 2,
      description: 'Settled with Alex',
      amount: 80.00,
      date: 'Yesterday',
      positive: true
    },
    {
      id: 3,
      description: 'Dinner at Goa Trip',
      amount: 45.00,
      date: 'July 10, 2026',
      positive: false
    }
  ])

  const [expenseTitle, setExpenseTitle] = useState('')
  const [expenseAmount, setExpenseAmount] = useState('')
  const [splitType, setSplitType] = useState('equal')

  const handleAddFunds = () => {
    const amount = parseFloat(
      prompt('Enter amount to add:', '100')
    )

    if (!isNaN(amount) && amount > 0) {
      setWalletBalance(prev => prev + amount)

      setTransactions(prev => [
        {
          id: Date.now(),
          description: 'Added Funds',
          amount,
          date: 'Just now',
          positive: true
        },
        ...prev
      ])
    }
  }

  const handleTransfer = () => {
    const amount = parseFloat(
      prompt('Enter amount to transfer:', '50')
    )

    if (!isNaN(amount) && amount > 0 && amount <= walletBalance) {
      setWalletBalance(prev => prev - amount)

      setTransactions(prev => [
        {
          id: Date.now(),
          description: 'Bank Transfer',
          amount,
          date: 'Just now',
          positive: false
        },
        ...prev
      ])
    } else {
      alert('Invalid amount or insufficient balance.')
    }
  }

  const handleSettleUp = (group) => {
    if (group.type === 'owe') {
      if (walletBalance >= group.balance) {
        setWalletBalance(prev => prev - group.balance)
        setTotalYouOwe(prev =>
          Math.max(0, prev - group.balance)
        )

        alert(`Settled $${group.balance} for ${group.name}`)
      } else {
        alert('Insufficient wallet balance.')
      }
    } else {
      setWalletBalance(prev => prev + group.balance)

      setTotalYouAreOwed(prev =>
        Math.max(0, prev - group.balance)
      )

      alert(`Received $${group.balance} from ${group.name}`)
    }
  }

  const submitExpense = (e) => {
    e.preventDefault()

    const amount = parseFloat(expenseAmount)

    if (!expenseTitle || isNaN(amount) || amount <= 0) {
      return
    }

    setTransactions(prev => [
      {
        id: Date.now(),
        description: `${expenseTitle} (${selectedGroup.name})`,
        amount,
        date: 'Just now',
        positive: false
      },
      ...prev
    ])

    setExpenseTitle('')
    setExpenseAmount('')
    setIsExpenseModalOpen(false)

    alert('Expense added successfully!')
  }

  return (
    <div className="app">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div>
          <div className="logo">
            <div className="logo-box">FS</div>
            <h1>FinSplit</h1>
          </div>

          <nav>

            <button
              className={activeTab === 'dashboard' ? 'active' : ''}
              onClick={() => setActiveTab('dashboard')}
            >
              <Wallet size={18} />
              Dashboard
            </button>

            <button
              className={activeTab === 'groups' ? 'active' : ''}
              onClick={() => setActiveTab('groups')}
            >
              <Users size={18} />
              Groups
            </button>

            <button
              className={activeTab === 'analytics' ? 'active' : ''}
              onClick={() => setActiveTab('analytics')}
            >
              <PieChart size={18} />
              Analytics
            </button>

          </nav>
        </div>

        <div className="version">
          FinSplit v1.0.0
        </div>

      </aside>


      {/* MAIN */}
      <main className="main">

        <header className="header">

          <div>
            <h2>
              {activeTab.charAt(0).toUpperCase() +
                activeTab.slice(1)}
            </h2>

            <p>Smart Expense Management</p>
          </div>

          <div className="profile">
            <Bell size={20} />
            <div className="avatar">U</div>
            <span>Active User</span>
          </div>

        </header>


        <div className="content">

          {/* DASHBOARD */}

          {activeTab === 'dashboard' && (

            <>
              <div className="top-grid">

                <div className="wallet-card">

                  <span className="wallet-label">
                    PRIMARY WALLET
                  </span>

                  <h3>Wallet Balance</h3>

                  <div className="balance">
                    ${walletBalance.toFixed(2)}
                  </div>

                  <div className="wallet-buttons">

                    <button onClick={handleAddFunds}>
                      <ArrowDownLeft size={16} />
                      Add Funds
                    </button>

                    <button onClick={handleTransfer}>
                      <ArrowUpRight size={16} />
                      Transfer
                    </button>

                  </div>

                </div>


                <div className="summary-card owe">

                  <ArrowUpRight size={30} />

                  <p>Total You Owe</p>

                  <h2>
                    ${totalYouOwe.toFixed(2)}
                  </h2>

                </div>


                <div className="summary-card owed">

                  <ArrowDownLeft size={30} />

                  <p>Total You Are Owed</p>

                  <h2>
                    ${totalYouAreOwed.toFixed(2)}
                  </h2>

                </div>

              </div>


              <div className="dashboard-grid">

                {/* GROUP BALANCES */}

                <div className="card">

                  <div className="card-header">
                    <h3>Outstanding Group Balances</h3>
                    <span>Action Required</span>
                  </div>

                  {groups.map(group => (

                    <div className="group-row" key={group.id}>

                      <div>
                        <h4>{group.name}</h4>

                        <p>
                          Members: {group.members.join(', ')}
                        </p>
                      </div>

                      <div className="group-actions">

                        <strong
                          className={
                            group.type === 'owed'
                              ? 'green'
                              : 'red'
                          }
                        >
                          {group.type === 'owed'
                            ? `You are owed $${group.balance}`
                            : `You owe $${group.balance}`}
                        </strong>

                        <button
                          onClick={() =>
                            handleSettleUp(group)
                          }
                        >
                          Settle Up
                        </button>

                      </div>

                    </div>

                  ))}

                </div>


                {/* TRANSACTIONS */}

                <div className="card">

                  <h3>Recent Transactions</h3>

                  {transactions.map(tx => (

                    <div className="transaction" key={tx.id}>

                      <div className="transaction-icon">
                        {tx.positive
                          ? <ArrowDownLeft size={17} />
                          : <ArrowUpRight size={17} />}
                      </div>

                      <div className="transaction-info">

                        <strong>
                          {tx.description}
                        </strong>

                        <small>
                          {tx.date}
                        </small>

                      </div>

                      <b
                        className={
                          tx.positive
                            ? 'green'
                            : 'red'
                        }
                      >
                        {tx.positive ? '+' : '-'}
                        ${tx.amount.toFixed(2)}
                      </b>

                    </div>

                  ))}

                </div>

              </div>

            </>

          )}


          {/* GROUPS */}

          {activeTab === 'groups' && (

            <div className="groups-layout">

              <div className="card group-list">

                <h3>My Groups</h3>

                {groups.map(group => (

                  <button
                    key={group.id}
                    className={
                      selectedGroup.id === group.id
                        ? 'selected-group'
                        : ''
                    }
                    onClick={() =>
                      setSelectedGroup(group)
                    }
                  >
                    <strong>{group.name}</strong>
                    <small>
                      {group.members.length} members
                    </small>
                  </button>

                ))}

              </div>


              <div className="card group-detail">

                <div className="card-header">

                  <div>
                    <h2>
                      {selectedGroup.name}
                    </h2>

                    <p>
                      Expense splitting and settlements
                    </p>
                  </div>

                  <button
                    className="primary-btn"
                    onClick={() =>
                      setIsExpenseModalOpen(true)
                    }
                  >
                    <Plus size={17} />
                    Add Expense
                  </button>

                </div>


                <div className="members">

                  {selectedGroup.members.map(
                    (member, index) => {

                      if (member === 'You') return null

                      return (

                        <div
                          className="member"
                          key={index}
                        >

                          <span>{member}</span>

                          <strong>
                            {selectedGroup.type === 'owed'
                              ? `owes You $${(
                                  selectedGroup.balance / 2
                                ).toFixed(2)}`
                              : `You owe $${(
                                  selectedGroup.balance / 3
                                ).toFixed(2)}`}
                          </strong>

                        </div>

                      )
                    }
                  )}

                </div>

              </div>

            </div>

          )}


          {/* ANALYTICS */}

          {activeTab === 'analytics' && (

            <div className="analytics">

              <div className="card">

                <h3>Monthly Expenditure</h3>

                <div className="bars">

                  <div
                    className="bar"
                    style={{ height: '75%' }}
                  >
                    <span>Rent</span>
                  </div>

                  <div
                    className="bar"
                    style={{ height: '45%' }}
                  >
                    <span>Food</span>
                  </div>

                  <div
                    className="bar"
                    style={{ height: '30%' }}
                  >
                    <span>Travel</span>
                  </div>

                </div>

              </div>


              <div className="card">

                <h3>Personal vs Shared</h3>

                <div className="progress-section">

                  <p>
                    Personal Spending
                    <b>65%</b>
                  </p>

                  <div className="progress">
                    <div
                      style={{ width: '65%' }}
                    />
                  </div>

                  <p>
                    Shared Spending
                    <b>35%</b>
                  </p>

                  <div className="progress">
                    <div
                      style={{ width: '35%' }}
                    />
                  </div>

                </div>

              </div>

            </div>

          )}

        </div>

      </main>


      {/* EXPENSE MODAL */}

      {isExpenseModalOpen && (

        <div className="modal-overlay">

          <div className="modal">

            <button
              className="close"
              onClick={() =>
                setIsExpenseModalOpen(false)
              }
            >
              <X />
            </button>

            <h2>
              Add Expense
            </h2>

            <form onSubmit={submitExpense}>

              <input
                type="text"
                placeholder="Expense title"
                value={expenseTitle}
                onChange={e =>
                  setExpenseTitle(e.target.value)
                }
                required
              />

              <input
                type="number"
                step="0.01"
                placeholder="Amount"
                value={expenseAmount}
                onChange={e =>
                  setExpenseAmount(e.target.value)
                }
                required
              />

              <select
                value={splitType}
                onChange={e =>
                  setSplitType(e.target.value)
                }
              >
                <option value="equal">
                  Equal Split
                </option>

                <option value="percentage">
                  Percentage
                </option>

                <option value="itemized">
                  Itemized
                </option>
              </select>

              <button
                type="submit"
                className="submit-btn"
              >
                Add Expense
              </button>

            </form>

          </div>

        </div>

      )}

    </div>
  )
}

export default App