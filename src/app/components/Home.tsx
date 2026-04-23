import { useState } from 'react';
import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectCategory } from '../types';
import { ContactModal } from './ContactModal';

const categories: (ProjectCategory | 'Todos')[] = ['Todos', 'Clima', 'Energia', 'Água', 'Resíduos'];

export function Home() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'Todos'>('Todos');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProjects = selectedCategory === 'Todos'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
      newsletter: formData.get('newsletter') === 'on'
    };

    // Criar link mailto com todos os dados
    const emailBody = `
Nome: ${data.name}
Email: ${data.email}
Assunto: ${data.subject}

Mensagem:
${data.message}

${data.newsletter ? 'Deseja receber newsletter: Sim' : 'Deseja receber newsletter: Não'}
    `.trim();

    const mailtoLink = `mailto:14757@ipam.pt?subject=${encodeURIComponent(String(data.subject))}&body=${encodeURIComponent(emailBody)}`;

    // Abrir cliente de email
    window.location.href = mailtoLink;

    // Mostrar modal de agradecimento
    setIsModalOpen(true);

    // Limpar formulário
    e.currentTarget.reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      <header className="bg-white/80 backdrop-blur-sm border-b border-emerald-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-full text-sm mb-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              5-8 de Maio • Guimarães
            </div>
            <h1 className="text-4xl sm:text-5xl text-gray-900">
              Eco-Digithon Guimarães
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Projetos inovadores de sustentabilidade digital desenvolvidos por estudantes de Guimarães
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200 scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-emerald-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6 text-center text-gray-600">
          {filteredProjects.length} {filteredProjects.length === 1 ? 'projeto' : 'projetos'}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🌱</div>
            <p className="text-gray-500 text-lg">Nenhum projeto encontrado nesta categoria</p>
          </div>
        )}
      </main>

      <section className="relative text-white mt-32 py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1761212534376-a8b8d7c56669?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2000)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 via-teal-800/85 to-blue-900/90" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block p-4 bg-white/10 rounded-full mb-6">
            <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          <h2 className="text-3xl sm:text-4xl mb-6">
            O Futuro do Planeta Está nas Nossas Mãos
          </h2>

          <p className="text-xl text-emerald-50 mb-6 leading-relaxed">
            As alterações climáticas não são um problema do futuro — são a realidade do presente.
            Cada ação conta, cada inovação importa, cada voz faz a diferença.
          </p>

          <p className="text-lg text-emerald-100 max-w-3xl mx-auto">
            Estes projetos representam mais do que ideias: são soluções criadas por jovens que acreditam
            num futuro sustentável. Juntos, estamos a construir a mudança que o mundo precisa de ver.
          </p>
          <p className="mt-4 text-xl text-white">
            A hora de agir é agora. 🌍
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12 border border-gray-100">
          <div className="text-center mb-10">
            <h2 className="text-3xl text-gray-900 mb-3">
              Entre em Contacto
            </h2>
            <p className="text-gray-600 text-lg">
              Tem questões sobre o Eco-Digithon? Quer participar ou apoiar os projetos? Fale connosco!
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 mb-2">
                  Nome *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                  placeholder="O seu nome"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                  placeholder="seu@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-gray-700 mb-2">
                Assunto *
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                placeholder="Como podemos ajudar?"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-gray-700 mb-2">
                Mensagem *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all resize-none"
                placeholder="Escreva a sua mensagem aqui..."
              />
            </div>

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="newsletter"
                name="newsletter"
                className="mt-1 w-5 h-5 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
              />
              <label htmlFor="newsletter" className="text-gray-600 cursor-pointer">
                Quero receber novidades sobre o Eco-Digithon e futuros eventos de sustentabilidade
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 text-white py-4 rounded-lg hover:bg-emerald-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
            >
              Enviar Mensagem
            </button>
          </form>
        </div>
      </section>

      <footer className="bg-gray-900 text-white mt-20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2026 Eco-Digithon Guimarães • Inovação para um futuro sustentável
          </p>
        </div>
      </footer>

      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
