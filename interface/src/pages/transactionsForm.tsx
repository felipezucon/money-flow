import Button from '@/components/button';
import Card from '@/components/card';
import Input from '@/components/input';
import Select from '@/components/select';
import TransactionSelector from '@/components/trasactionSelector';
import { getCategories } from '@/services/category.service';
import { createTransaction } from '@/services/transactions.service';
import type { CategoryType } from '@/types/category.type';
import { TransactionType, type CreateTransactionDTO } from '@/types/transactions.type';
import { AlertCircleIcon, Calendar, DollarSignIcon, SaveIcon, TagIcon } from 'lucide-react';
import { useEffect, useId, useState, type ChangeEvent, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';

interface FormData {
  description: string;
  amount: number;
  date: string;
  categoryId: string;
  type: TransactionType;
}

const initialFormData = {
  description: '',
  amount: 0,
  date: '',
  categoryId: '',
  type: TransactionType.EXPENSE,
};

const TransactionsForm = () => {
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [error, setError] = useState<string | null>(null);
  const formId = useId();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async (): Promise<void> => {
      const response = await getCategories();
      setCategories(response);
    };

    fetchCategories();
  }, []);

  const validatedForm = (): boolean => {
    if (!formData.description && !formData.date && !formData.categoryId && formData.amount <= 0) {
      setError('Preencha todos os campos');
      return false;
    }
    if (!formData.description) {
      setError('Coloque uma descrição');
      return false;
    }
    if (formData.amount <= 0) {
      setError('O valor deve ser maior que zero');
      return false;
    }

    if (!formData.date) {
      setError('Coloque uma data');
      return false;
    }
    if (!formData.categoryId) {
      setError('Selecione uma categoria');
      return false;
    }

    return true;
  };

  const filteredCategories = categories.filter((category) => category.type === formData.type);

  const handleTransactionType = (itemType: TransactionType): void => {
    setFormData((prev) => ({ ...prev, type: itemType }));
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
    const { name, value } = event.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent): Promise<void> => {
    event.preventDefault();

    try {
      if (!validatedForm()) {
        return;
      }

      const transactionData: CreateTransactionDTO = {
        description: formData.description,
        amount: formData.amount,
        date: `${formData.date}T12:00:00.000Z`,
        categoryId: formData.categoryId,
        type: formData.type,
      };

      await createTransaction(transactionData);
      toast.success('Transação adicionada com sucesso!');
      navigate('/transactions');
    } catch (err) {
      toast.error('Falha ao adicionar transação');
    }

    console.log(event);
  };

  const handleCancel = () => {
    navigate('/transactions');
  };

  return (
    <div className="container-app py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Nova Transação</h1>
        <Card>
          {error && (
            <div className="flex items-center bg-red-500 border border-red-700 rounded-xl p-4 mb-6 gap-2 text-red-700">
              <AlertCircleIcon size={20} className="mr-2" />
              <p>{error}</p>
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="mb-4 flex flex-col gap-2">
              <label htmlFor={formId}>Tipo de Despesa</label>
              <TransactionSelector
                onChange={handleTransactionType}
                id={formId}
                value={formData.type}
              />
            </div>
            <Input
              label="Descrição"
              name="description"
              type="text"
              value={formData.description}
              onChange={handleChange}
              placeholder="Ex.: Hamburguer, Gasolina, Aluguel, etc..."
            />

            <Input
              label="Valor"
              name="amount"
              type="number"
              step="0.01"
              value={formData.amount}
              onChange={handleChange}
              placeholder="0,00"
              icon={<DollarSignIcon size={16} />}
            />

            <Input
              label="Data"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              placeholder="DD/MM/AAAA"
              icon={<Calendar size={16} />}
            />

            <Select
              label="Categoria"
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              icon={<TagIcon size={16} />}
              options={[
                { value: '', label: 'Selecione uma categoria' },
                ...filteredCategories.map((category) => ({
                  value: category.id,
                  label: category.name,
                })),
              ]}
            />
            <div className="flex justify-end space-x-4">
              <Button variant="outline" onClick={handleCancel}>
                Cancelar
              </Button>
              <Button type="submit">
                <SaveIcon size={16} className="mr-2" />
                Salvar
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default TransactionsForm;
