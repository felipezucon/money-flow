import { TransactionType } from '@/types/transactions.type';

interface TransactionSelectorTypes {
  value: TransactionType;
  id?: string;
  onChange: (type: TransactionType) => void;
}

const TransactionSelector = ({ value, id, onChange }: TransactionSelectorTypes) => {
  const transactionsTypeButtons = [
    {
      type: TransactionType.EXPENSE,
      label: 'Despesa',
      activeClass: 'bg-red-500 border-red-700 text-red-700 font-medium',
      inactiveClass: 'bg-transparent border-red-500 text-red-500 hover:bg-red-200',
    },
    {
      type: TransactionType.INCOME,
      label: 'Receita',
      activeClass: 'bg-primary-500 border-primary-700 text-green-700 font-medium',
      inactiveClass: 'bg-transparent border-primary-700 text-primary-700 hover:bg-green-200',
    },
  ];

  return (
    <fieldset id={id} className="grid grid-cols-2 gap-4">
      {transactionsTypeButtons.map((item) => (
        <button
          type="button"
          key={item.type}
          onClick={() => onChange(item.type)}
          className={`flex items-center justify-center border rounded-md py-2 px-4 transition-all ${value === item.type ? item.activeClass : item.inactiveClass}`}
        >
          {item.label}
        </button>
      ))}
    </fieldset>
  );
};

export default TransactionSelector;
