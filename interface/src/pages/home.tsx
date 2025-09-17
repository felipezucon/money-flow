import { CreditCard, List, TrendingUp, Wallet } from 'lucide-react';
import type { JSX } from 'react';
import { useNavigate } from 'react-router';
import Button from '../components/button';

interface Feature {
  icon: JSX.Element;
  title: string;
  description: string;
}

const Home = () => {
  const navigate = useNavigate();

  const features: ReadonlyArray<Feature> = [
    {
      icon: <Wallet className="w-8 h-8 text-primary-500" />,
      title: 'Controle Financeiro',
      description:
        'Monitore suas despesas e receitas em um só lugar, com uma interface intuitiva e fácil de usar.',
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary-500" />,
      title: 'Relatórios',
      description:
        'Visualize graficamente seus gastos e entenda para onde seu dinheiro está indo.',
    },
    {
      icon: <List className="w-8 h-8 text-primary-500" />,
      title: 'Categorias Personalizadas',
      description:
        'Organize suas transações em categorias para melhor análise.',
    },
    {
      icon: <CreditCard className="w-8 h-8 text-primary-500" />,
      title: 'Transações Ilimitadas',
      description:
        'Adicione quantas transações quiser e mantenha um histórico completo de suas finanças.',
    },
  ];

  return (
    <div className="bg-gray-950 min-h-screen">
      <div className="container-app">
        {/* Hero Section */}
        <section className="py-12 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Gerencie suas finanças com{' '}
                <span className="text-primary-500">MoneyFlow</span>
              </h1>
              <p className="text-lg text-white mb-8">
                Uma plataforma simples e eficiente para controlar suas despesas
                e receitas. Organize suas finanças pessoais ou de seu negócio
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Button
                  className="px-6 py-3"
                  onClick={() => navigate('/login')}
                >
                  Começar agora
                </Button>
              </div>
            </div>
          </div>
        </section>
        {/* Cards Section */}
        <section className="py-12 md:py-20 bg-gray-850 rounded-xl">
          <div className="container-app">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">
                Recursos do MoneyFlow
              </h2>
              <p className="text-lg text-white max-w-2xl mx-auto">
                Nossa plataforma oferece tudo o que você precisa para manter
                suas finanças organizadas.
              </p>
            </div>
            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:shadow-lg hover:shadow-primary-500/50"
                >
                  <div className="bg-primary-500/10 mb-4 p-3  rounded-full inline-block">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Final Section */}
        <section className="py-12 md:py-20 ">
          <div className="bg-gray-850 p-8 md:p-12 rounded-xl text-center border border-gray-700">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
              Pronto para organizar suas finanças?
            </h3>
            <p className="text-white/90 max-w-[650px] mx-auto mb-8">
              Comece a usar o MoneyFlow hoje mesmo e tenha o controle total
              sobre seu dinheiro. É gratuito e fácil de usar!
            </p>
            <Button
              className="mx-auto px-6 py-3"
              onClick={() => navigate('/login')}
            >
              Criar Conta Gratuíta
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
