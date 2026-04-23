import { Project } from '../types';

export const projects: Project[] = [
  {
    id: '1',
    name: 'EcoCharge',
    school: 'Escola Secundária de Guimarães',
    group: 'Green Innovators',
    category: 'Energia',
    thumbnail: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop',
    description: 'Sistema inteligente de carregamento solar para dispositivos móveis, promovendo energia limpa e acessível em espaços públicos.',
    objectives: [
      'Reduzir o consumo de energia da rede elétrica',
      'Promover a utilização de energias renováveis',
      'Criar pontos de carregamento sustentáveis em escolas'
    ],
    impact: 'Potencial redução de 500kg de CO₂ por ano por estação de carregamento instalada.',
    members: ['Ana Silva', 'Pedro Costa', 'Maria Santos', 'João Oliveira']
  },
  {
    id: '2',
    name: 'AquaSense',
    school: 'Colégio das Caldinhas',
    group: 'Hydro Guardians',
    category: 'Água',
    thumbnail: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop',
    description: 'Monitor IoT para deteção de desperdício de água em edifícios escolares, com alertas em tempo real.',
    objectives: [
      'Identificar fugas de água automaticamente',
      'Reduzir o desperdício hídrico nas escolas',
      'Consciencializar a comunidade escolar'
    ],
    impact: 'Economia estimada de 30.000 litros de água por mês por escola.',
    members: ['Rita Ferreira', 'Tiago Mendes', 'Sofia Rodrigues']
  },
  {
    id: '3',
    name: 'ClimaTech',
    school: 'Escola Secundária Francisco de Holanda',
    group: 'Climate Warriors',
    category: 'Clima',
    thumbnail: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&h=600&fit=crop',
    description: 'Plataforma de monitorização da qualidade do ar local com sensores distribuídos pela cidade de Guimarães.',
    objectives: [
      'Mapear a qualidade do ar em tempo real',
      'Alertar sobre níveis críticos de poluição',
      'Criar dados abertos para investigação climática'
    ],
    impact: 'Rede de 20 sensores cobrindo toda a área urbana de Guimarães.',
    members: ['Carlos Pereira', 'Inês Martins', 'Diogo Sousa', 'Beatriz Lima']
  },
  {
    id: '4',
    name: 'ResiCycle',
    school: 'Escola EB 2,3 de Briteiros',
    group: 'Eco Warriors',
    category: 'Resíduos',
    thumbnail: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=600&fit=crop',
    description: 'App gamificada para incentivar a reciclagem correta com sistema de recompensas para alunos e famílias.',
    objectives: [
      'Aumentar a taxa de reciclagem nas escolas',
      'Educar sobre separação correta de resíduos',
      'Criar competição saudável entre turmas'
    ],
    impact: 'Aumento de 45% na reciclagem nas escolas piloto.',
    members: ['Miguel Alves', 'Laura Ribeiro', 'André Carvalho']
  },
  {
    id: '5',
    name: 'SolarCampus',
    school: 'Universidade do Minho',
    group: 'UMinho Sustentável',
    category: 'Energia',
    thumbnail: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&h=600&fit=crop',
    description: 'Projeto de instalação de painéis solares nos telhados do campus com sistema de monitorização de produção energética.',
    objectives: [
      'Gerar 40% da energia consumida no campus',
      'Reduzir a pegada de carbono da universidade',
      'Servir como laboratório vivo para investigação'
    ],
    impact: 'Redução anual de 150 toneladas de emissões de CO₂.',
    members: ['Prof. António Gomes', 'Sara Lopes', 'Nuno Fernandes', 'Cláudia Pinto', 'Ricardo Castro']
  },
  {
    id: '6',
    name: 'GreenRoof',
    school: 'Escola Secundária Martins Sarmento',
    group: 'Urban Greeners',
    category: 'Clima',
    thumbnail: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&h=600&fit=crop',
    description: 'Implementação de telhados verdes nas escolas para mitigar ilhas de calor urbano e promover biodiversidade.',
    objectives: [
      'Reduzir temperatura interna dos edifícios',
      'Criar habitats para insetos polinizadores',
      'Melhorar a qualidade do ar urbano'
    ],
    impact: 'Redução de 3-5°C na temperatura ambiente dos edifícios.',
    members: ['Teresa Gonçalves', 'Hugo Barbosa', 'Márcia Dias']
  }
];
