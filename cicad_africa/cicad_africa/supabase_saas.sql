-- ═══════════════════════════════════════════════════════════
-- Table des SaaS de CICAD AFRICA (indépendante du portfolio)
-- À exécuter une seule fois : Supabase → SQL Editor → New query
-- ═══════════════════════════════════════════════════════════
create table if not exists saas (
  id           bigint generated always as identity primary key,
  name         text not null,
  cat          text default 'Gestion en ligne',
  description  text,
  features     jsonb default '[]'::jsonb,
  link         text default '',
  image_url    text default '',
  icon         text default 'fi-rr-cloud',
  status       text default 'soon',      -- live | soon | draft
  sort_order   integer default 0,
  created_at   timestamptz default now()
);

alter table saas enable row level security;

-- Le site public peut lire les SaaS non masqués
create policy "Lecture publique saas" on saas
  for select using (status <> 'draft');

-- Seul l'administrateur connecté peut tout gérer
create policy "Admin gère saas" on saas
  for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');


-- ═══════════════════════════════════════════════════════════
-- Table des FORMATIONS DU CABINET (cabinet_formations)
-- ⚠ Distincte de la table "formation" de ton portfolio
--   (parcours académique) : celle-ci n'est JAMAIS touchée.
-- ═══════════════════════════════════════════════════════════
create table if not exists cabinet_formations (
  id           bigint generated always as identity primary key,
  name         text not null,
  level        text,
  duration     text,
  description  text,
  objectives   jsonb default '[]'::jsonb,
  status       text default 'published',   -- published | draft
  sort_order   integer default 0,
  created_at   timestamptz default now()
);

alter table cabinet_formations enable row level security;

create policy "Lecture publique cabinet_formations" on cabinet_formations
  for select using (status = 'published');

create policy "Admin gère cabinet_formations" on cabinet_formations
  for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Les 6 formations actuelles du site, pour partir de l'existant
insert into cabinet_formations (name, level, duration, description, objectives, status, sort_order) values
('Excel Avancé & Automatisation VBA','Débutant → Avancé','40 heures','Maîtrisez Excel de A à Z : formules avancées, TCD, macros et développement VBA pour automatiser vos processus comptables et financiers.','["Formules matricielles et fonctions avancées","Tableaux croisés dynamiques et Power Query","Développement de macros et UserForms VBA","Création de tableaux de bord interactifs"]','published',1),
('Comptabilité SYSCOHADA Pratique','Intermédiaire','32 heures','Formation complète en comptabilité générale conforme aux normes SYSCOHADA révisé : saisie, états financiers et clôture annuelle.','["Plan comptable SYSCOHADA révisé","Saisie, journaux et grand livre","Bilan, compte de résultat et TAFIRE","Clôture et révision comptable"]','published',2),
('Fiscalité Pratique au Bénin','Intermédiaire','24 heures','Maîtrisez les obligations fiscales béninoises : TVA, IS, IR, charges sociales et déclarations e-services DGI Bénin.','["Régimes fiscaux et obligations déclaratives","TVA, IS, IR et retenues à la source","Charges sociales CNSS et IPTS","Déclarations via e-services DGI"]','published',3),
('Analyse Financière & Tableaux de bord','Avancé','28 heures','Transformez vos données comptables en indicateurs de pilotage, ratios financiers et tableaux de bord.','["Analyse des ratios de performance","Diagnostic financier complet","Tableaux de bord Excel dynamiques","Prévisions de trésorerie et BFR"]','published',4),
('Digitalisation & Automatisation Comptable','Intermédiaire','20 heures','Automatisez vos tâches répétitives et digitalisez vos flux comptables avec des outils de gestion adaptés.','["Automatisation des reportings Excel","Génération automatique de PDF","Digitalisation des processus comptables","Déploiement d’outils de gestion VBA"]','published',5),
('Sage 100 Comptabilité','Débutant → Avancé','36 heures','Formation complète sur Sage 100 : paramétrage, saisie, traitements périodiques, états légaux et clôture.','["Paramétrage et plan comptable","Saisie et traitements comptables","États légaux et tableaux de bord","Clôture et révision sous Sage"]','published',6);


-- ═══════════════════════════════════════════════════════════
-- CHIFFRES CLÉS (bande sombre sous l'accueil)
-- ═══════════════════════════════════════════════════════════
create table if not exists cabinet_stats (
  id          bigint generated always as identity primary key,
  value       numeric not null,
  suffix      text default '',          -- '', '+', '%', 'k'
  label       text not null,
  status      text default 'published', -- published | draft
  sort_order  integer default 0,
  created_at  timestamptz default now()
);
alter table cabinet_stats enable row level security;
create policy "Lecture publique cabinet_stats" on cabinet_stats
  for select using (status = 'published');
create policy "Admin gère cabinet_stats" on cabinet_stats
  for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Chiffres de départ, vérifiables (modifiables depuis l'admin)
insert into cabinet_stats (value, suffix, label, status, sort_order) values
(6,  '', 'Formations professionnelles', 'published', 1),
(17, '', 'États de la zone OHADA',      'published', 2);

-- ═══════════════════════════════════════════════════════════
-- TÉMOIGNAGES (la section reste masquée tant qu'il n'y en a aucun de publié)
-- ═══════════════════════════════════════════════════════════
create table if not exists cabinet_temoignages (
  id          bigint generated always as identity primary key,
  name        text not null,
  role        text default '',
  company     text default '',
  quote       text not null,
  rating      integer default 0,        -- 0 = sans étoiles, sinon 3 à 5
  photo_url   text default '',
  status      text default 'published', -- published | draft
  sort_order  integer default 0,
  created_at  timestamptz default now()
);
alter table cabinet_temoignages enable row level security;
create policy "Lecture publique cabinet_temoignages" on cabinet_temoignages
  for select using (status = 'published');
create policy "Admin gère cabinet_temoignages" on cabinet_temoignages
  for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');
