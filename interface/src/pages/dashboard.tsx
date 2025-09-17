import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  CustomTooltip,
} from '@/components/ui/chart';
import { ArrowDown, ArrowUp, Calendar, TrendingUp, Wallet } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Pie, PieChart, XAxis } from 'recharts';
import Card from '../components/card';
import MonthYearSelect from '../components/monthYearSelect';
import { getTransactionsMonthly, getTransactionsSummary } from '../services/transactions.service';
import type { MonthlyItem, TransactionSummary } from '../types/transactions.type';
import { formatCurrency } from '../utils/formatters';

const initialSummary: TransactionSummary = {
  balance: 0,
  totalExpenses: 0,
  totalIncomes: 0,
  expensesByCategory: [],
};

interface ChartLabelProps {
  categoryName: string;
  percent: number;
}

const Dashboard = () => {
  const currentDate = new Date();
  const [year, setYear] = useState<number>(currentDate.getFullYear());
  const [month, setMonth] = useState<number>(currentDate.getMonth() + 1);
  const [summary, setSummary] = useState<TransactionSummary>(initialSummary);
  const [monthlyData, setMonthlyData] = useState<MonthlyItem[]>([]);

  const balanceColor =
    summary.balance === 0
      ? 'text-white'
      : summary.balance > 0
        ? 'text-primary-500/80'
        : 'text-red-500';

  useEffect(() => {
    async function loadTransactionsSummary() {
      const response = await getTransactionsSummary(month, year);

      setSummary(response);
    }

    loadTransactionsSummary();
  }, [month, year]);

  useEffect(() => {
    async function loadTransactionsMonthly() {
      const response = await getTransactionsMonthly(month, year);

      setMonthlyData(Array.isArray(response?.historial) ? response.historial : []);
    }

    loadTransactionsMonthly();
  }, [month, year]);

  const formatedCurrency = formatCurrency;

  const renderPieChartLabel = ({ categoryName, percent }: ChartLabelProps): string => {
    return `${categoryName}: ${(percent * 100).toFixed(1)}%`;
  };

  const formatToolTipValue = (value: unknown) => (
    <span className="bg-popover text-primary font-medium tabular-nums">
      {formatCurrency(typeof value === 'number' ? value : Number(value))}
    </span>
  );

  const chartData = summary.expensesByCategory.map((item) => ({
    categoryId: item.categoryId,
    categoryName: item.categoryName,
    amount: item.amount,
    fill: item.categoryColor,
  }));

  const chartConfig: ChartConfig = {
    amount: { label: 'Despesas' },
    ...summary.expensesByCategory.reduce((acc, item) => {
      acc[item.categoryId] = {
        label: item.categoryName,
        color: item.categoryColor,
      };
      return acc;
    }, {} as ChartConfig),
  };

  const barChartConfig = {
    income: {
      label: 'Receitas',
      color: '#37e359',
    },
    expenses: {
      label: 'Despesas',
      color: '#ff5873',
    },
  } satisfies ChartConfig;

  return (
    <div className="container-app py-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h1 className="text-2xl font-bold mb-4 md:mb-0">Dashboard</h1>
        <MonthYearSelect
          month={month}
          year={year}
          onMonthChange={setMonth}
          onYearChange={setYear}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card
          icon={<Wallet size={20} className="text-primary-500" />}
          title="Saldo"
          hover
          glowEffect={`${(summary.balance > 0 && 'glowgreen') || (summary.balance < 0 && 'glowred') || (summary.balance === 0 && '')}`}
        >
          <p
            className={`text-2xl font-semibold mt-2 ${balanceColor}`}
          >
            {formatedCurrency(summary.balance)}
          </p>
        </Card>

        <Card icon={<ArrowUp size={20} className="text-primary-500" />} title="Receitas" hover>
          <p className="text-2xl font-semibold mt-2 text-primary-500">
            {formatedCurrency(summary.totalIncomes)}
          </p>
        </Card>

        <Card icon={<ArrowDown size={20} className="text-red-500" />} title="Despesas" hover>
          <p className="text-2xl font-semibold mt-2 text-red-500">
            {formatedCurrency(summary.totalExpenses)}
          </p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6 mt-3">
        <Card
          icon={<TrendingUp size={20} className="text-primary-500" />}
          title="Despesas por categoria"
          className="min-h-80"
        >
          {summary.expensesByCategory.length > 0 ? (
            <div className="h-72 mt-4">
              <ChartContainer config={chartConfig} className="mx-auto max-h-63 pb-0 dark">
                <PieChart>
                  <ChartTooltip
                    content={<ChartTooltipContent formatter={formatToolTipValue} hideLabel />}
                  />
                  <Pie
                    data={chartData}
                    dataKey="amount"
                    label={renderPieChartLabel}
                    nameKey="categoryName"
                  />
                </PieChart>
              </ChartContainer>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-500">
              <p> Sem dados disponiveis</p>
            </div>
          )}
        </Card>

        <Card
          icon={<Calendar size={20} className="text-primary-500" />}
          title="Histórico Mensal"
          className="min-h-80 mt-4"
        >
          {monthlyData.length > 0 ? (
            <div className="h-72 mt-4">
              <ChartContainer config={barChartConfig}>
                <BarChart accessibilityLayer data={monthlyData}>
                  <CartesianGrid vertical={false} stroke="rgba(255, 255, 255, 0.1)" />
                  <XAxis
                    dataKey="name"
                    stroke="#94A3B8"
                    tick={{ style: { textTransform: 'capitalize' } }}
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                  />
                  <ChartTooltip cursor={false} content={<CustomTooltip />} />
                  <Bar dataKey="income" fill="var(--color-income)" radius={4} />
                  <Bar dataKey="expenses" fill="var(--color-expenses)" radius={4} />
                </BarChart>
              </ChartContainer>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-500">
              <p> Sem dados disponiveis</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
