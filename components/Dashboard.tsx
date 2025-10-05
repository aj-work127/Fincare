"use client"

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Textarea } from "./ui/Textarea";
import { ScrollArea } from "./ui/ScrollArea";
import { 
  Home, 
  Plus, 
  Trash2, 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  CreditCard,
  PiggyBank,
  Sparkles,
  ChevronLeft,
  Calendar,
  DollarSign,
  ShoppingCart,
  Coffee,
  Car,
  Home as HomeIcon,
  Zap,
  MoreHorizontal,
  Brain,
  BarChart3,
  Target,
  Bell,
  BookOpen,
  Settings,
  LineChart,
  AlertCircle,
  CheckCircle2,
  Clock,
  TrendingUpIcon,
  ArrowUpRight,
  ArrowDownRight,
  PieChart,
  Activity,
  Award,
  Info,
  Shield,
  FileText,
  Mail,
  Phone
} from "lucide-react";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "./ui/Select";
import { Badge } from "./ui/Badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/Tabs";
import { Progress } from "./ui/Progress";
import { 
  BarChart, 
  Bar, 
  LineChart as RechartsLineChart, 
  Line, 
  PieChart as RechartsPieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  Area,
  AreaChart
} from "recharts";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/Avatar";
import { Separator } from "./ui/Separator";

interface DashboardProps {
  onNavigateHome?: () => void;
}

interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  type: "income" | "expense";
}

interface Budget {
  category: string;
  limit: number;
  spent: number;
  icon: any;
}

interface Investment {
  id: string;
  name: string;
  type: string;
  amount: number;
  return: number;
  risk: "Low" | "Medium" | "High";
}

interface Goal {
  id: string;
  name: string;
  target: number;
  current: number;
  deadline: string;
  icon: any;
}

interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  status: "paid" | "pending" | "overdue";
  category: string;
}

export function Dashboard({ onNavigateHome }: DashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: "1", title: "Monthly Salary", amount: 5000, category: "Income", date: "2025-10-01", type: "income" },
    { id: "2", title: "Freelance Project", amount: 1200, category: "Income", date: "2025-10-02", type: "income" },
    { id: "3", title: "Grocery Shopping", amount: 120, category: "Food", date: "2025-10-03", type: "expense" },
    { id: "4", title: "Gas Station", amount: 60, category: "Transportation", date: "2025-10-03", type: "expense" },
    { id: "5", title: "Coffee Shop", amount: 15, category: "Food", date: "2025-10-04", type: "expense" },
    { id: "6", title: "Electricity Bill", amount: 95, category: "Utilities", date: "2025-10-02", type: "expense" },
    { id: "7", title: "Internet Bill", amount: 60, category: "Utilities", date: "2025-10-02", type: "expense" },
    { id: "8", title: "Restaurant", amount: 85, category: "Food", date: "2025-10-03", type: "expense" },
  ]);

  const [budgets, setBudgets] = useState<Budget[]>([
    { category: "Food", limit: 500, spent: 220, icon: ShoppingCart },
    { category: "Transportation", limit: 300, spent: 60, icon: Car },
    { category: "Utilities", limit: 200, spent: 155, icon: Zap },
    { category: "Entertainment", limit: 150, spent: 35, icon: Coffee },
  ]);

  const [investments, setInvestments] = useState<Investment[]>([
    { id: "1", name: "S&P 500 Index Fund", type: "Index Fund", amount: 15000, return: 12.5, risk: "Medium" },
    { id: "2", name: "Tech Stocks Portfolio", type: "Stocks", amount: 8500, return: 18.2, risk: "High" },
    { id: "3", name: "Bond Fund", type: "Bonds", amount: 10000, return: 4.8, risk: "Low" },
    { id: "4", name: "Real Estate ETF", type: "ETF", amount: 12000, return: 9.3, risk: "Medium" },
  ]);

  const [goals, setGoals] = useState<Goal[]>([
    { id: "1", name: "Emergency Fund", target: 20000, current: 15000, deadline: "2025-12-31", icon: Shield },
    { id: "2", name: "Vacation Fund", target: 5000, current: 2500, deadline: "2026-06-30", icon: Target },
    { id: "3", name: "New Car", target: 30000, current: 8000, deadline: "2026-12-31", icon: Car },
    { id: "4", name: "Home Down Payment", target: 50000, current: 12000, deadline: "2027-12-31", icon: HomeIcon },
  ]);

  const [bills, setBills] = useState<Bill[]>([
    { id: "1", name: "Rent", amount: 1500, dueDate: "2025-10-05", status: "pending", category: "Housing" },
    { id: "2", name: "Car Insurance", amount: 180, dueDate: "2025-10-10", status: "pending", category: "Insurance" },
    { id: "3", name: "Credit Card", amount: 450, dueDate: "2025-10-15", status: "pending", category: "Credit" },
    { id: "4", name: "Phone Bill", amount: 75, dueDate: "2025-10-08", status: "pending", category: "Utilities" },
    { id: "5", name: "Gym Membership", amount: 50, dueDate: "2025-10-01", status: "paid", category: "Lifestyle" },
  ]);

  const [newExpense, setNewExpense] = useState({
    title: "",
    amount: "",
    category: "Food",
    type: "expense" as "income" | "expense",
  });

  const [aiAnalysis, setAiAnalysis] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const totalIncome = expenses
    .filter(e => e.type === "income")
    .reduce((sum, e) => sum + e.amount, 0);

  const totalExpenses = expenses
    .filter(e => e.type === "expense")
    .reduce((sum, e) => sum + e.amount, 0);

  const balance = totalIncome - totalExpenses;

  const totalInvestments = investments.reduce((sum, inv) => sum + inv.amount, 0);
  const avgInvestmentReturn = investments.reduce((sum, inv) => sum + inv.return, 0) / investments.length;

  const addExpense = () => {
    if (newExpense.title && newExpense.amount) {
      const expense: Expense = {
        id: Date.now().toString(),
        title: newExpense.title,
        amount: parseFloat(newExpense.amount),
        category: newExpense.category,
        date: new Date().toISOString().split('T')[0],
        type: newExpense.type,
      };
      setExpenses([expense, ...expenses]);
      setNewExpense({ title: "", amount: "", category: "Food", type: "expense" });
    }
  };

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  const analyzeWithAI = () => {
    setIsAnalyzing(true);
    
    setTimeout(() => {
      const analysis = generateAIAnalysis();
      setAiAnalysis(analysis);
      setIsAnalyzing(false);
    }, 2000);
  };

  const generateAIAnalysis = () => {
    const savingsRate = ((balance / totalIncome) * 100).toFixed(1);
    const topExpenseCategory = expenses
      .filter(e => e.type === "expense")
      .reduce((acc, e) => {
        acc[e.category] = (acc[e.category] || 0) + e.amount;
        return acc;
      }, {} as Record<string, number>);
    
    const topCategory = Object.entries(topExpenseCategory)
      .sort((a, b) => b[1] - a[1])[0];

    return `📊 AI Financial Analysis Report

💰 Current Financial Health: ${balance > 0 ? 'Strong' : 'Needs Attention'}

Key Insights:
✓ Your savings rate is ${savingsRate}% - ${parseFloat(savingsRate) > 20 ? 'Excellent!' : 'Could be improved'}
✓ Total Income: $${totalIncome.toFixed(2)}
✓ Total Expenses: $${totalExpenses.toFixed(2)}
✓ Current Balance: $${balance.toFixed(2)}
✓ Investment Portfolio: $${totalInvestments.toFixed(2)} with ${avgInvestmentReturn.toFixed(1)}% avg return

📈 Spending Analysis:
• Your highest expense category is ${topCategory?.[0] || 'N/A'} ($${topCategory?.[1]?.toFixed(2) || '0'})
• You've made ${expenses.filter(e => e.type === "expense").length} expense transactions this period
• Budget utilization: ${budgets.map(b => `${b.category} ${((b.spent/b.limit)*100).toFixed(0)}%`).join(', ')}

🎯 Personalized Recommendations:

1. Savings Goal: Aim to save at least 20% of your income. ${parseFloat(savingsRate) < 20 ? `You're currently at ${savingsRate}%. Try reducing discretionary spending by $${((totalIncome * 0.2) - balance).toFixed(2)}.` : 'Great job maintaining your savings rate!'}

2. Budget Optimization: ${topCategory?.[0] ? `Consider setting a stricter budget for ${topCategory[0]}. Current spending: $${topCategory[1]?.toFixed(2)}` : 'Review your spending categories'}

3. Emergency Fund: ${goals[0].current > totalExpenses * 3 ? 'You have a healthy emergency fund!' : `Build an emergency fund covering 3-6 months of expenses ($${(totalExpenses * 3).toFixed(2)} - $${(totalExpenses * 6).toFixed(2)})`}

4. Investment Diversification: Your portfolio shows an average return of ${avgInvestmentReturn.toFixed(1)}%. Consider:
   • Rebalancing if any single investment exceeds 30% of portfolio
   • Adding more low-risk assets if you're risk-averse
   • Dollar-cost averaging for volatile markets

5. Upcoming Bills Alert: You have ${bills.filter(b => b.status === 'pending').length} pending bills totaling $${bills.filter(b => b.status === 'pending').reduce((sum, b) => sum + b.amount, 0).toFixed(2)}

6. Goal Progress: 
   ${goals.map(g => `• ${g.name}: ${((g.current/g.target)*100).toFixed(0)}% complete`).join('\n   ')}

💡 Next Steps:
✓ Pay upcoming bills before due dates to avoid late fees
✓ Increase emergency fund contribution by $${((20000 - goals[0].current) / 12).toFixed(2)}/month
✓ Review and cancel unused subscriptions
✓ Consider tax-advantaged accounts (401k, IRA, HSA)
✓ Schedule a consultation with our CA for tax optimization

Your financial discipline is ${parseFloat(savingsRate) > 15 ? 'commendable' : 'a work in progress'}. Keep monitoring your progress!`;
  };

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, any> = {
      Food: ShoppingCart,
      Transportation: Car,
      Utilities: Zap,
      Entertainment: Coffee,
      Income: DollarSign,
    };
    return icons[category] || MoreHorizontal;
  };

  // Chart data
  const monthlyData = [
    { month: "Apr", income: 4500, expenses: 3200, savings: 1300 },
    { month: "May", income: 5200, expenses: 3800, savings: 1400 },
    { month: "Jun", income: 4800, expenses: 3500, savings: 1300 },
    { month: "Jul", income: 5500, expenses: 3900, savings: 1600 },
    { month: "Aug", income: 5000, expenses: 3600, savings: 1400 },
    { month: "Sep", income: 5300, expenses: 3700, savings: 1600 },
    { month: "Oct", income: totalIncome, expenses: totalExpenses, savings: balance },
  ];

  const expenseByCategoryData = Object.entries(
    expenses
      .filter(e => e.type === "expense")
      .reduce((acc, e) => {
        acc[e.category] = (acc[e.category] || 0) + e.amount;
        return acc;
      }, {} as Record<string, number>)
  ).map(([name, value]) => ({ name, value }));

  const COLORS = ['#10b981', '#6366f1', '#f59e0b', '#ef4444', '#8b5cf6'];

  const investmentData = investments.map(inv => ({
    name: inv.name,
    value: inv.amount,
    return: inv.return
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 dark:from-slate-950 dark:via-slate-900 dark:to-emerald-950">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 glass-card border-b border-border/50">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={onNavigateHome}
                className="hover:bg-accent/10"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 ai-gradient rounded-full flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-foreground">Financial Dashboard</h1>
                  <p className="text-xs text-muted-foreground">Welcome back, User</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="relative"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
              >
                <Settings className="w-5 h-5" />
              </Button>
              <Avatar className="w-9 h-9">
                <AvatarFallback className="ai-gradient text-white">U</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          {/* Tab Navigation */}
          <div className="overflow-x-auto">
            <TabsList className="glass-card p-1 inline-flex w-full lg:w-auto">
              <TabsTrigger value="overview" className="gap-2">
                <BarChart3 className="w-4 h-4" />
                <span className="hidden sm:inline">Overview</span>
              </TabsTrigger>
              <TabsTrigger value="analytics" className="gap-2">
                <LineChart className="w-4 h-4" />
                <span className="hidden sm:inline">Analytics</span>
              </TabsTrigger>
              <TabsTrigger value="ai-insights" className="gap-2">
                <Brain className="w-4 h-4" />
                <span className="hidden sm:inline">AI Insights</span>
              </TabsTrigger>
              <TabsTrigger value="bills" className="gap-2">
                <Calendar className="w-4 h-4" />
                <span className="hidden sm:inline">Bills</span>
              </TabsTrigger>
              <TabsTrigger value="investments" className="gap-2">
                <TrendingUp className="w-4 h-4" />
                <span className="hidden sm:inline">Investments</span>
              </TabsTrigger>
              <TabsTrigger value="budget" className="gap-2">
                <Target className="w-4 h-4" />
                <span className="hidden sm:inline">Budget</span>
              </TabsTrigger>
              <TabsTrigger value="goals" className="gap-2">
                <Award className="w-4 h-4" />
                <span className="hidden sm:inline">Goals</span>
              </TabsTrigger>
              <TabsTrigger value="learn" className="gap-2">
                <BookOpen className="w-4 h-4" />
                <span className="hidden sm:inline">Learn</span>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* OVERVIEW TAB */}
          <TabsContent value="overview" className="space-y-6">
            {/* Account Summary Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card className="glass-card border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <Wallet className="w-4 h-4" />
                    Total Balance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground">${balance.toFixed(2)}</div>
                  <p className="text-xs text-emerald flex items-center gap-1 mt-2">
                    <TrendingUp className="w-3 h-3" /> +12.5% from last month
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <ArrowUpRight className="w-4 h-4" />
                    Total Income
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-emerald">${totalIncome.toFixed(2)}</div>
                  <p className="text-xs text-muted-foreground mt-2">This month</p>
                </CardContent>
              </Card>

              <Card className="glass-card border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <ArrowDownRight className="w-4 h-4" />
                    Total Expenses
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-destructive">${totalExpenses.toFixed(2)}</div>
                  <p className="text-xs text-muted-foreground mt-2">This month</p>
                </CardContent>
              </Card>

              <Card className="glass-card border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <PieChart className="w-4 h-4" />
                    Investments
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground">${totalInvestments.toFixed(0)}</div>
                  <p className="text-xs text-emerald flex items-center gap-1 mt-2">
                    <TrendingUp className="w-3 h-3" /> {avgInvestmentReturn.toFixed(1)}% avg return
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions & Recent Transactions */}
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Add Transaction */}
              <div className="lg:col-span-2">
                <Card className="glass-card border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Plus className="w-5 h-5" />
                      Quick Add Transaction
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      <div className="grid gap-4 md:grid-cols-2">
                        <Select
                          value={newExpense.type}
                          onValueChange={(value: "income" | "expense") => 
                            setNewExpense({ ...newExpense, type: value })
                          }
                        >
                          <SelectTrigger className="glass-card border-0">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="expense">Expense</SelectItem>
                            <SelectItem value="income">Income</SelectItem>
                          </SelectContent>
                        </Select>
                        <Select
                          value={newExpense.category}
                          onValueChange={(value) => setNewExpense({ ...newExpense, category: value })}
                        >
                          <SelectTrigger className="glass-card border-0">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Food">Food</SelectItem>
                            <SelectItem value="Transportation">Transportation</SelectItem>
                            <SelectItem value="Utilities">Utilities</SelectItem>
                            <SelectItem value="Entertainment">Entertainment</SelectItem>
                            <SelectItem value="Income">Income</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <Input
                          placeholder="Description"
                          value={newExpense.title}
                          onChange={(e) => setNewExpense({ ...newExpense, title: e.target.value })}
                          className="glass-card border-0"
                        />
                        <Input
                          type="number"
                          placeholder="Amount"
                          value={newExpense.amount}
                          onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                          className="glass-card border-0"
                        />
                      </div>
                      <Button onClick={addExpense} className="ai-gradient text-white">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Transaction
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Notifications */}
              <Card className="glass-card border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <Bell className="w-4 h-4" />
                    Recent Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[180px]">
                    <div className="space-y-3">
                      <div className="flex gap-3 p-2 glass-card rounded-lg">
                        <AlertCircle className="w-4 h-4 text-destructive mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">Bill Due Soon</p>
                          <p className="text-xs text-muted-foreground">Rent payment in 2 days</p>
                        </div>
                      </div>
                      <div className="flex gap-3 p-2 glass-card rounded-lg">
                        <CheckCircle2 className="w-4 h-4 text-emerald mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">Budget on Track</p>
                          <p className="text-xs text-muted-foreground">Food budget 44% used</p>
                        </div>
                      </div>
                      <div className="flex gap-3 p-2 glass-card rounded-lg">
                        <TrendingUp className="w-4 h-4 text-emerald mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">Investment Gain</p>
                          <p className="text-xs text-muted-foreground">Portfolio up 2.3%</p>
                        </div>
                      </div>
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>

            {/* Recent Transactions */}
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Recent Transactions
                </CardTitle>
                <CardDescription>Your latest financial activity</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px] pr-4">
                  <div className="space-y-3">
                    {expenses.slice(0, 8).map((expense) => {
                      const Icon = getCategoryIcon(expense.category);
                      return (
                        <div
                          key={expense.id}
                          className="flex items-center justify-between p-4 glass-card rounded-xl hover:scale-[1.01] transition-transform"
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              expense.type === "income" ? "bg-emerald/10" : "bg-destructive/10"
                            }`}>
                              <Icon className={`w-5 h-5 ${
                                expense.type === "income" ? "text-emerald" : "text-destructive"
                              }`} />
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{expense.title}</p>
                              <p className="text-sm text-muted-foreground">{expense.category} • {expense.date}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <p className={`font-bold ${
                              expense.type === "income" ? "text-emerald" : "text-foreground"
                            }`}>
                              {expense.type === "income" ? "+" : "-"}${expense.amount.toFixed(2)}
                            </p>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => deleteExpense(expense.id)}
                              className="hover:bg-destructive/10 hover:text-destructive"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ANALYTICS TAB */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Income vs Expenses Trend */}
              <Card className="glass-card border-0">
                <CardHeader>
                  <CardTitle>Income vs Expenses</CardTitle>
                  <CardDescription>Monthly trend analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Area type="monotone" dataKey="income" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                      <Area type="monotone" dataKey="expenses" stackId="2" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Expense by Category */}
              <Card className="glass-card border-0">
                <CardHeader>
                  <CardTitle>Expense Distribution</CardTitle>
                  <CardDescription>By category</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RechartsPieChart>
                      <Pie
                        data={expenseByCategoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {expenseByCategoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Savings Trend */}
              <Card className="glass-card border-0">
                <CardHeader>
                  <CardTitle>Savings Trend</CardTitle>
                  <CardDescription>Monthly savings over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RechartsLineChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="savings" stroke="#10b981" strokeWidth={2} />
                    </RechartsLineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Monthly Comparison */}
              <Card className="glass-card border-0">
                <CardHeader>
                  <CardTitle>Monthly Comparison</CardTitle>
                  <CardDescription>Income, expenses, and savings</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="income" fill="#10b981" />
                      <Bar dataKey="expenses" fill="#ef4444" />
                      <Bar dataKey="savings" fill="#6366f1" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* AI INSIGHTS TAB */}
          <TabsContent value="ai-insights" className="space-y-6">
            <Card className="glass-card border-2 border-emerald/30">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-emerald">
                      <Brain className="w-6 h-6" />
                      AI Financial Insights
                    </CardTitle>
                    <CardDescription>Personalized recommendations powered by AI</CardDescription>
                  </div>
                  <Button
                    onClick={analyzeWithAI}
                    className="ai-gradient text-white"
                    disabled={isAnalyzing}
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    {isAnalyzing ? "Analyzing..." : "Refresh Analysis"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {!aiAnalysis && !isAnalyzing ? (
                  <div className="text-center py-12">
                    <Brain className="w-16 h-16 mx-auto text-emerald/50 mb-4" />
                    <p className="text-muted-foreground mb-4">Click "Refresh Analysis" to get AI-powered insights</p>
                    <Button onClick={analyzeWithAI} className="ai-gradient text-white">
                      <Brain className="w-4 h-4 mr-2" />
                      Generate AI Analysis
                    </Button>
                  </div>
                ) : isAnalyzing ? (
                  <div className="space-y-4 py-8">
                    <div className="flex items-center justify-center gap-3">
                      <Brain className="w-8 h-8 text-emerald animate-pulse" />
                      <p className="text-lg">Analyzing your financial data...</p>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>
                ) : (
                  <ScrollArea className="h-[600px] pr-4">
                    <pre className="text-sm text-foreground whitespace-pre-wrap font-sans leading-relaxed">
                      {aiAnalysis}
                    </pre>
                  </ScrollArea>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* BILLS TAB */}
          <TabsContent value="bills" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="glass-card border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Upcoming Bills
                  </CardTitle>
                  <CardDescription>Manage your recurring payments</CardDescription>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[400px] pr-4">
                    <div className="space-y-3">
                      {bills.map((bill) => (
                        <div
                          key={bill.id}
                          className={`p-4 glass-card rounded-xl border-l-4 ${
                            bill.status === 'paid' ? 'border-emerald' :
                            bill.status === 'overdue' ? 'border-destructive' :
                            'border-yellow-500'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className="font-medium text-foreground">{bill.name}</p>
                              <p className="text-sm text-muted-foreground">{bill.category}</p>
                            </div>
                            <Badge variant={
                              bill.status === 'paid' ? 'default' :
                              bill.status === 'overdue' ? 'destructive' :
                              'secondary'
                            }>
                              {bill.status}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-lg">${bill.amount}</span>
                            <span className="text-sm text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              Due: {bill.dueDate}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              <Card className="glass-card border-0">
                <CardHeader>
                  <CardTitle>Payment Calendar</CardTitle>
                  <CardDescription>Overview of this month's payments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="glass-card p-4 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Total Due This Month</span>
                        <span className="text-2xl font-bold text-destructive">
                          ${bills.filter(b => b.status !== 'paid').reduce((sum, b) => sum + b.amount, 0)}
                        </span>
                      </div>
                      <Progress 
                        value={(bills.filter(b => b.status === 'paid').length / bills.length) * 100} 
                        className="h-2"
                      />
                      <p className="text-xs text-muted-foreground mt-2">
                        {bills.filter(b => b.status === 'paid').length} of {bills.length} bills paid
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-medium">Upcoming in Next 7 Days</h4>
                      {bills
                        .filter(b => b.status === 'pending')
                        .slice(0, 3)
                        .map(bill => (
                          <div key={bill.id} className="flex items-center justify-between p-3 glass-card rounded-lg">
                            <div>
                              <p className="text-sm font-medium">{bill.name}</p>
                              <p className="text-xs text-muted-foreground">{bill.dueDate}</p>
                            </div>
                            <span className="font-bold">${bill.amount}</span>
                          </div>
                        ))}
                    </div>

                    <Button className="w-full ai-gradient text-white">
                      <Plus className="w-4 h-4 mr-2" />
                      Add New Bill
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* INVESTMENTS TAB */}
          <TabsContent value="investments" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3 mb-6">
              <Card className="glass-card border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Portfolio Value</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground">${totalInvestments.toLocaleString()}</div>
                  <p className="text-xs text-emerald flex items-center gap-1 mt-2">
                    <TrendingUp className="w-3 h-3" /> +${(totalInvestments * 0.085).toFixed(0)} this month
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Average Return</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-emerald">{avgInvestmentReturn.toFixed(1)}%</div>
                  <p className="text-xs text-muted-foreground mt-2">Across all investments</p>
                </CardContent>
              </Card>

              <Card className="glass-card border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Risk Level</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-yellow-600">Medium</div>
                  <p className="text-xs text-muted-foreground mt-2">Balanced portfolio</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="glass-card border-0">
                <CardHeader>
                  <CardTitle>Investment Portfolio</CardTitle>
                  <CardDescription>Your current investments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {investments.map((investment) => (
                      <div key={investment.id} className="p-4 glass-card rounded-xl">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-medium text-foreground">{investment.name}</p>
                            <p className="text-sm text-muted-foreground">{investment.type}</p>
                          </div>
                          <Badge variant={
                            investment.risk === 'Low' ? 'default' :
                            investment.risk === 'High' ? 'destructive' :
                            'secondary'
                          }>
                            {investment.risk} Risk
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-lg">${investment.amount.toLocaleString()}</span>
                          <span className={`text-sm font-medium ${
                            investment.return > 0 ? 'text-emerald' : 'text-destructive'
                          } flex items-center gap-1`}>
                            <TrendingUp className="w-3 h-3" />
                            +{investment.return}%
                          </span>
                        </div>
                        <Progress value={(investment.amount / totalInvestments) * 100} className="h-1 mt-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-0">
                <CardHeader>
                  <CardTitle>Portfolio Allocation</CardTitle>
                  <CardDescription>Distribution by investment type</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RechartsPieChart>
                      <Pie
                        data={investmentData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }: any) => `${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {investmentData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2 mt-4">
                    {investmentData.map((inv, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                          <span className="text-muted-foreground">{inv.name.split(' ')[0]}</span>
                        </div>
                        <span className="font-medium">${inv.value.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* BUDGET TAB */}
          <TabsContent value="budget" className="space-y-6">
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Budget Tracker
                </CardTitle>
                <CardDescription>Monitor your spending against budgets</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2">
                  {budgets.map((budget) => {
                    const Icon = budget.icon;
                    const percentage = (budget.spent / budget.limit) * 100;
                    const remaining = budget.limit - budget.spent;
                    return (
                      <div key={budget.category} className="p-6 glass-card rounded-xl">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 ai-gradient rounded-full flex items-center justify-center">
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h3 className="font-medium">{budget.category}</h3>
                              <p className="text-sm text-muted-foreground">Monthly Budget</p>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Spent</span>
                            <span className="font-bold text-foreground">${budget.spent} / ${budget.limit}</span>
                          </div>
                          <Progress value={percentage} className="h-3" />
                          <div className="flex items-center justify-between text-sm">
                            <span className={percentage > 80 ? 'text-destructive' : 'text-emerald'}>
                              {percentage.toFixed(0)}% used
                            </span>
                            <span className="text-muted-foreground">
                              ${remaining} remaining
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* GOALS TAB */}
          <TabsContent value="goals" className="space-y-6">
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Financial Goals
                </CardTitle>
                <CardDescription>Track your progress towards your goals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2">
                  {goals.map((goal) => {
                    const Icon = goal.icon;
                    const percentage = (goal.current / goal.target) * 100;
                    const remaining = goal.target - goal.current;
                    return (
                      <div key={goal.id} className="p-6 glass-card rounded-xl">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-emerald/10 rounded-full flex items-center justify-center">
                              <Icon className="w-6 h-6 text-emerald" />
                            </div>
                            <div>
                              <h3 className="font-medium">{goal.name}</h3>
                              <p className="text-sm text-muted-foreground">Due: {goal.deadline}</p>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-2xl font-bold text-foreground">${goal.current.toLocaleString()}</span>
                            <span className="text-sm text-muted-foreground">of ${goal.target.toLocaleString()}</span>
                          </div>
                          <Progress value={percentage} className="h-3" />
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-emerald font-medium">
                              {percentage.toFixed(0)}% complete
                            </span>
                            <span className="text-muted-foreground">
                              ${remaining.toLocaleString()} to go
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* LEARN TAB */}
          <TabsContent value="learn" className="space-y-6">
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Financial Learning Center
                </CardTitle>
                <CardDescription>Improve your financial literacy</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {[
                    {
                      title: "Understanding Investment Basics",
                      category: "Investing",
                      duration: "10 min read",
                      level: "Beginner"
                    },
                    {
                      title: "Tax Optimization Strategies",
                      category: "Taxes",
                      duration: "15 min read",
                      level: "Intermediate"
                    },
                    {
                      title: "Building an Emergency Fund",
                      category: "Savings",
                      duration: "8 min read",
                      level: "Beginner"
                    },
                    {
                      title: "Diversification Techniques",
                      category: "Investing",
                      duration: "12 min read",
                      level: "Advanced"
                    },
                    {
                      title: "Budgeting Like a Pro",
                      category: "Budgeting",
                      duration: "10 min read",
                      level: "Beginner"
                    },
                    {
                      title: "Retirement Planning Guide",
                      category: "Planning",
                      duration: "20 min read",
                      level: "Intermediate"
                    },
                  ].map((article, index) => (
                    <div key={index} className="p-4 glass-card rounded-xl hover:scale-105 transition-transform cursor-pointer">
                      <Badge className="mb-2">{article.category}</Badge>
                      <h3 className="font-medium mb-2">{article.title}</h3>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>{article.duration}</span>
                        <Badge variant="outline">{article.level}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-0 border-l-4 border-l-emerald">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-emerald">
                  <Sparkles className="w-5 h-5" />
                  AI Financial Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    "Consider increasing your emergency fund to cover 6 months of expenses",
                    "You're spending 35% more on dining out this month compared to last month",
                    "Your investment portfolio could benefit from more diversification",
                    "Set up automatic transfers to reach your vacation goal faster",
                    "Review your subscriptions - you could save $45/month by canceling unused services"
                  ].map((tip, index) => (
                    <div key={index} className="flex gap-3 p-3 glass-card rounded-lg">
                      <Info className="w-5 h-5 text-emerald mt-0.5 flex-shrink-0" />
                      <p className="text-sm">{tip}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="mt-12 border-t border-border/50 glass-card">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <h3 className="font-medium mb-3">About</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Team</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-3">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Compliance</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-3">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">FAQs</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-3">Contact</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  support@financialai.com
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  1-800-FINANCE
                </li>
              </ul>
            </div>
          </div>
          <Separator className="my-6" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© 2025 Financial AI Dashboard. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald" />
              <span>Bank-level security • FDIC Insured • SOC 2 Compliant</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
