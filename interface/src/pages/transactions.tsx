import Button from '@/components/button';
import Card from '@/components/card';
import Input from '@/components/input';
import MonthYearSelect from '@/components/monthYearSelect';
import { deleteTransaction, getTransactions } from '@/services/transactions.service';
import { TransactionType, type Transaction } from '@/types/transactions.type';
import { formatCurrency, formatDate } from '@/utils/formatters';
import { AlertCircle, ArrowDown, ArrowUp, Plus, Search, TrashIcon } from 'lucide-react';
import { useEffect, useState, type ChangeEvent } from 'react';
import { Link } from 'react-router';
import { toast } from 'react-toastify';

const Transactions = () => {
  const currentDate = new Date();
  const [year, setYear] = useState<number>(currentDate.getFullYear());
  const [month, setMonth] = useState<number>(currentDate.getMonth() + 1);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);

  const [deleting, setDeleting] = useState<string>();
  const [searchText, setSearchText] = useState<string>('');

  const handleSearch = async (event: ChangeEvent<HTMLInputElement>): Promise<void> => {
    setSearchText(event.target.value);
    setFilteredTransactions(
      transactions.filter((transaction) =>
        transaction.description.toLowerCase().includes(event.target.value.toLowerCase()),
      ),
    );
  };

  const handleDelete = async (id: string): Promise<void> => {
    try {
      setDeleting(id);
      await deleteTransaction(id);
      setFilteredTransactions((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error(err);
      toast.error('Falha ao deletar transação');
    } finally {
      setDeleting('');
    }
  };

  const confirmDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja deletar essa transação?')) {
      handleDelete(id);
    }
  };

  const fetchTransaction = async (): Promise<void> => {
    try {
      setLoading(true);
      setError('');
      const data = await getTransactions({ month, year });
      setTransactions(data);
      setFilteredTransactions(data);
    } catch (err) {
      setError('Não foi possível carregar transações');
    } finally {
      setLoading(false);
    }
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies(fetchTransaction): fetchTransaction
  // biome-ignore lint/correctness/useExhaustiveDependencies(month): month
  // biome-ignore lint/correctness/useExhaustiveDependencies(year): year
  useEffect(() => {
    fetchTransaction();
  }, [month, year]);

  return (
    <div className="container-app py-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h1 className="text-2xl font-bold mb-4 md:mb-0">Transações</h1>
        <Link
          to="/transactions/new"
          className="bg-primary-500 text-gray-850 font-semibold px-4 py-2.5 gap-2 rounded-xl flex items-center justify-center hover:bg-primary-600 transition-all"
        >
          <Plus />
          Nova Transação
        </Link>
      </div>
      <div className="mb-6">
        <MonthYearSelect
          month={month}
          year={year}
          onMonthChange={setMonth}
          onYearChange={setYear}
        />
      </div>
      <Card className="mb-6">
        <Input
          placeholder="Buscar transações..."
          icon={<Search />}
          onChange={handleSearch}
          value={searchText}
        />
        <div className="overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center p-12">
              <div className="loader border-t-4 border-b-4 border-primary-500 rounded-full w-12 h-12 animate-spin" />
            </div>
          ) : error ? (
            <div className="p-8 text-center">
              <AlertCircle size={48} className="text-red-500 mx-auto mb-4" />
              <p>{error}</p>
              <Button onClick={fetchTransaction} className="w-fit mx-auto mt-10">
                Tentar novamente
              </Button>
            </div>
          ) : transactions.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">Nenhuma transação encontrada</p>
            </div>
          ) : (
            <div className="overflow-y-auto">
              <table className="divide-y divide-gray-700 min-w-full">
                <thead className="">
                  <tr>
                    <th
                      className="px-3 py-3 text-left text-xs font-medium text-gray-400 uppercase"
                      scope="col"
                    >
                      Descrição
                    </th>
                    <th
                      className="px-3 py-3 text-left text-xs font-medium text-gray-400 uppercase"
                      scope="col"
                    >
                      Data
                    </th>
                    <th
                      className="px-3 py-3 text-left text-xs font-medium text-gray-400 uppercase"
                      scope="col"
                    >
                      Categoria
                    </th>
                    <th
                      className="px-3 py-3 text-left text-xs font-medium text-gray-400 uppercase"
                      scope="col"
                    >
                      Valor
                    </th>
                    <th
                      className="px-3 py-3 text-left text-xs font-medium text-gray-400 uppercase"
                      scope="col"
                    >
                      {''}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {filteredTransactions.map((transaction) => (
                    <tr key={transaction.id} className="hover:bg-gray-800">
                      <td className="px-3 py-4 text-sm text-gray-400 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="mr-2">
                            {transaction.type === TransactionType.INCOME ? (
                              <ArrowUp size={18} className="text-primary-500" />
                            ) : (
                              <ArrowDown size={18} className="text-red-500" />
                            )}
                          </div>
                          <span className="text-sm font-medium text-gray-50">
                            {transaction.description}
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-4 text-sm text-gray-400 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="mr-2"> </div>
                          <span className="text-sm font-medium text-gray-50">
                            {formatDate(transaction.date)}
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-4 text-sm text-gray-400 whitespace-nowrap">
                        <div className="flex items-center">
                          <div
                            className="mr-2 w-2 h-2 rounded-full"
                            style={{ backgroundColor: transaction.category.color }}
                          />
                          <span className="text-sm font-medium text-gray-50">
                            {transaction.category.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-4 text-sm text-gray-400 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="mr-2"> </div>
                          <span
                            className={`text-sm font-medium ${transaction.type === TransactionType.INCOME ? 'text-primary-500' : 'text-red-500'}`}
                          >
                            {formatCurrency(transaction.amount)}
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-4 text-sm text-gray-400 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="mr-2">
                            <button
                              type="button"
                              className="text-sm font-medium text-red-500 cursor-pointer hover:text-red-700 transition-colors"
                              onClick={() => confirmDelete(transaction.id)}
                              disabled={deleting === transaction.id}
                            >
                              {deleting === transaction.id ? (
                                <span className="inline-block w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                              ) : (
                                <TrashIcon size={16} />
                              )}
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default Transactions;
