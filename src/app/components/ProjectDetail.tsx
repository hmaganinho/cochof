import { useParams, Link, useNavigate } from 'react-router';
import { projects } from '../data/projects';

const categoryColors = {
  Clima: 'bg-sky-100 text-sky-700 border-sky-300',
  Energia: 'bg-amber-100 text-amber-700 border-amber-300',
  Água: 'bg-blue-100 text-blue-700 border-blue-300',
  Resíduos: 'bg-emerald-100 text-emerald-700 border-emerald-300'
};

export function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-gray-900 mb-4">Projeto não encontrado</h2>
          <Link to="/" className="text-emerald-600 hover:text-emerald-700 underline">
            Voltar à página principal
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      <header className="bg-white/80 backdrop-blur-sm border-b border-emerald-100 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-600 hover:text-emerald-600 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Voltar aos projetos
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="relative aspect-[21/9] overflow-hidden bg-gray-100">
            <img
              src={project.thumbnail}
              alt={project.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-6 right-6">
              <span className={`px-4 py-2 rounded-full text-base border shadow-lg ${categoryColors[project.category]}`}>
                {project.category}
              </span>
            </div>
          </div>

          <div className="p-8 sm:p-12">
            <h1 className="text-4xl mb-6 text-gray-900">
              {project.name}
            </h1>

            <div className="grid sm:grid-cols-2 gap-4 mb-8 pb-8 border-b border-gray-200">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-emerald-600 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Escola</div>
                  <div className="text-gray-900">{project.school}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-emerald-600 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Grupo</div>
                  <div className="text-gray-900">{project.group}</div>
                </div>
              </div>
            </div>

            <section className="mb-8">
              <h2 className="text-2xl text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-emerald-600 rounded-full"></span>
                Descrição do Projeto
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {project.description}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-emerald-600 rounded-full"></span>
                Objetivos
              </h2>
              <ul className="space-y-3">
                {project.objectives.map((objective, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-emerald-600 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-700">{objective}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-emerald-600 rounded-full"></span>
                Impacto Esperado
              </h2>
              <div className="bg-gradient-to-r from-emerald-50 to-blue-50 border border-emerald-200 rounded-xl p-6">
                <p className="text-gray-800 text-lg">
                  {project.impact}
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-emerald-600 rounded-full"></span>
                Equipa
              </h2>
              <div className="flex flex-wrap gap-3">
                {project.members.map((member, index) => (
                  <div
                    key={index}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full border border-gray-200"
                  >
                    {member}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </article>
      </main>

      <footer className="bg-gray-900 text-white mt-20 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2026 Eco-Digithon Guimarães • Inovação para um futuro sustentável
          </p>
        </div>
      </footer>
    </div>
  );
}
