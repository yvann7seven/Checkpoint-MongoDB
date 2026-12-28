"use client";

import { useState } from "react";

type Contact = {
  id: string;
  nom: string;
  prenom: string;
  courriel?: string;
  age: number;
};

type ContactFilter = "all" | "adults" | "ah";

const initialContacts: Contact[] = [
  {
    id: "671a20000000000000000001",
    nom: "Ben",
    prenom: "Moris",
    courriel: "ben@gmail.com",
    age: 26,
  },
  {
    id: "671a20000000000000000002",
    nom: "Kefi",
    prenom: "Seif",
    courriel: "kefi@gmail.com",
    age: 15,
  },
  {
    id: "671a20000000000000000003",
    nom: "Emilie",
    prenom: "brouge",
    courriel: "emilie.b@gmail.com",
    age: 40,
  },
  {
    id: "671a20000000000000000004",
    nom: "Alex",
    prenom: "Brown",
    age: 4,
  },
  {
    id: "671a20000000000000000005",
    nom: "Denzel",
    prenom: "Washington",
    age: 3,
  },
];

const filterOptions: { id: ContactFilter; label: string; count: string }[] = [
  { id: "all", label: "Tous les contacts", count: "find()" },
  { id: "adults", label: "Plus de 18 ans", count: "age: { $gt: 18 }" },
  {
    id: "ah",
    label: 'Nom contenant "ah"',
    count: 'age > 18 + nom: /ah/i',
  },
];

function initials(contact: Contact) {
  return `${contact.prenom.charAt(0)}${contact.nom.charAt(0)}`.toUpperCase();
}

function displayId(id: string) {
  return `${id.slice(0, 8)}…${id.slice(-4)}`;
}

export default function Home() {
  const [contacts, setContacts] = useState(initialContacts);
  const [filter, setFilter] = useState<ContactFilter>("all");
  const [selectedId, setSelectedId] = useState(initialContacts[0].id);
  const [updated, setUpdated] = useState(false);
  const [deletedCount, setDeletedCount] = useState(0);
  const [notice, setNotice] = useState("Les cinq contacts de départ sont prêts.");

  const visibleContacts = contacts.filter((contact) => {
    if (filter === "adults") return contact.age > 18;
    if (filter === "ah") {
      return contact.age > 18 && contact.nom.toLowerCase().includes("ah");
    }
    return true;
  });
  const selectedContact = contacts.find((contact) => contact.id === selectedId);
  const adultCount = contacts.filter((contact) => contact.age > 18).length;

  function showContactFilter(nextFilter: ContactFilter) {
    setFilter(nextFilter);
    setNotice(
      nextFilter === "all"
        ? `${contacts.length} contact(s) affiché(s).`
        : `${contacts.filter((contact) => {
            if (nextFilter === "adults") return contact.age > 18;
            return (
              contact.age > 18 && contact.nom.toLowerCase().includes("ah")
            );
          }).length} résultat(s) pour cette recherche.`,
    );
  }

  function updateKefi() {
    const found = contacts.some(
      (contact) => contact.nom === "Kefi" && contact.prenom === "Seif",
    );

    if (!found) {
      setNotice("Kefi Seif n’est plus dans la liste.");
      return;
    }

    setContacts((current) =>
      current.map((contact) =>
        contact.nom === "Kefi" && contact.prenom === "Seif"
          ? { ...contact, prenom: "Anis" }
          : contact,
      ),
    );
    setUpdated(true);
    setNotice("Prénom mis à jour : Kefi Seif → Kefi Anis.");
  }

  function deleteYoungContacts() {
    const toDelete = contacts.filter((contact) => contact.age < 5);
    setContacts((current) => current.filter((contact) => contact.age >= 5));
    setDeletedCount((count) => count + toDelete.length);
    if (toDelete.some((contact) => contact.id === selectedId)) {
      setSelectedId(
        contacts.find((contact) => contact.age >= 5)?.id ?? "",
      );
    }
    setNotice(`${toDelete.length} contact(s) de moins de 5 ans supprimé(s).`);
  }

  function resetDemo() {
    setContacts(initialContacts);
    setFilter("all");
    setSelectedId(initialContacts[0].id);
    setUpdated(false);
    setDeletedCount(0);
    setNotice("Démo réinitialisée avec les cinq contacts d’origine.");
  }

  return (
    <main className="min-h-screen bg-[#f5f6f2] text-[#172720]">
      <header className="border-b border-[#e7e9e2] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#183c30] text-sm font-bold text-[#d4f27d]">
              db
            </span>
            <span>
              <span className="block text-sm font-semibold tracking-tight">
                Carnet de contacts
              </span>
              <span className="block text-xs text-[#7d8980]">
                Atelier MongoDB
              </span>
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[#dce8cf] bg-[#f4f8ec] px-3 py-1.5 text-xs font-semibold text-[#456a38]">
            <span className="h-2 w-2 rounded-full bg-[#71a94e]" />
            MODE DÉMO
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 pb-12 pt-8 sm:px-8 sm:pt-12">
        <section className="relative overflow-hidden rounded-[28px] bg-[#183c30] px-6 py-8 text-white sm:px-10 sm:py-10">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-10 h-44 w-44 rounded-full border border-white/10" />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#c7e58c]">
                Point de contrôle · opérations CRUD
              </p>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
                Les contacts,
                <br className="hidden sm:block" /> bien en ordre.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-6 text-[#d0ddd5] sm:text-base">
                Explorez les requêtes MongoDB, puis testez la mise à jour et la
                suppression sans toucher à votre base réelle.
              </p>
            </div>
            <div className="flex gap-3">
              <div className="min-w-32 rounded-2xl border border-white/15 bg-white/[.07] p-4">
                <span className="text-xs text-[#c3d2c9]">Dans la liste</span>
                <span className="mt-2 block text-3xl font-semibold">
                  {contacts.length.toString().padStart(2, "0")}
                </span>
                <span className="text-xs text-[#c3d2c9]">contacts</span>
              </div>
              <div className="min-w-32 rounded-2xl border border-white/15 bg-white/[.07] p-4">
                <span className="text-xs text-[#c3d2c9]">Adultes</span>
                <span className="mt-2 block text-3xl font-semibold">
                  {adultCount.toString().padStart(2, "0")}
                </span>
                <span className="text-xs text-[#c3d2c9]">plus de 18 ans</span>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-5 flex flex-col justify-between gap-3 rounded-2xl border border-[#e6e9e1] bg-white px-4 py-3 sm:flex-row sm:items-center sm:px-5">
          <p className="flex items-center gap-2 text-sm text-[#526158]" aria-live="polite">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#edf5e2] text-xs font-bold text-[#557d3a]">
              ✓
            </span>
            {notice}
          </p>
          <button
            type="button"
            onClick={resetDemo}
            className="self-start rounded-lg px-3 py-2 text-sm font-semibold text-[#42634d] transition hover:bg-[#f1f5ed] sm:self-auto"
          >
            Réinitialiser la démo
          </button>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.8fr)]">
          <section className="overflow-hidden rounded-2xl border border-[#e6e9e1] bg-white">
            <div className="border-b border-[#edf0e9] px-5 pb-4 pt-5 sm:px-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-semibold tracking-tight">
                      Liste des contacts
                    </h2>
                    <span className="rounded-md bg-[#f0f3ec] px-2 py-1 font-mono text-[10px] text-[#647267]">
                      contact · liste de contacts
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#879188]">
                    Les identifiants ci-dessous sont des exemples de démonstration.
                  </p>
                </div>
                <span className="rounded-full bg-[#f4f6f2] px-3 py-1 text-xs font-medium text-[#748078]">
                  {visibleContacts.length} résultat
                  {visibleContacts.length === 1 ? "" : "s"}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filtres de contacts">
                {filterOptions.map((option) => (
                  <button
                    type="button"
                    key={option.id}
                    onClick={() => showContactFilter(option.id)}
                    aria-pressed={filter === option.id}
                    className={`rounded-lg border px-3 py-2 text-left transition ${
                      filter === option.id
                        ? "border-[#234b3a] bg-[#234b3a] text-white"
                        : "border-[#e7ebe4] bg-white text-[#5d6b60] hover:border-[#bfcdb6] hover:bg-[#f8faf6]"
                    }`}
                  >
                    <span className="block text-xs font-semibold">
                      {option.label}
                    </span>
                    <span
                      className={`mt-1 block font-mono text-[10px] ${
                        filter === option.id ? "text-[#cbdccf]" : "text-[#98a198]"
                      }`}
                    >
                      {option.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left">
                <thead>
                  <tr className="bg-[#fafbf8] text-[10px] uppercase tracking-[0.13em] text-[#929c92]">
                    <th className="px-5 py-3 font-semibold sm:px-6">Contact</th>
                    <th className="px-4 py-3 font-semibold">Courriel</th>
                    <th className="px-4 py-3 font-semibold">Âge</th>
                    <th className="px-5 py-3 text-right font-semibold sm:px-6">
                      Identifiant
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0f2ed]">
                  {visibleContacts.map((contact) => (
                    <tr
                      key={contact.id}
                      className="transition hover:bg-[#fbfcfa]"
                    >
                      <td className="px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#edf3e7] text-xs font-bold text-[#527244]">
                            {initials(contact)}
                          </span>
                          <span>
                            <span className="block text-sm font-semibold">
                              {contact.prenom} {contact.nom}
                            </span>
                            <span className="mt-1 block text-[10px] text-[#9aa39b]">
                              {contact.age < 18 ? "Mineur" : "Majeur"}
                            </span>
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm text-[#69766d]">
                        {contact.courriel ?? (
                          <span className="text-[#b4bbb4]">Non renseigné</span>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                            contact.age < 5
                              ? "bg-[#fff1e9] text-[#b66c3a]"
                              : "bg-[#f0f4ec] text-[#5e7554]"
                          }`}
                        >
                          {contact.age} ans
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right font-mono text-[11px] text-[#89968c] sm:px-6">
                        {displayId(contact.id)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {visibleContacts.length === 0 && (
                <div className="px-6 py-12 text-center">
                  <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#f2f4ef] text-lg text-[#819083]">
                    ∅
                  </span>
                  <p className="mt-3 text-sm font-semibold text-[#4e5c52]">
                    Aucun contact trouvé
                  </p>
                  <p className="mt-1 text-xs text-[#879188]">
                    Aucun nom fourni ne contient « ah ».
                  </p>
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#edf0e9] bg-[#fcfdfa] px-5 py-3 text-xs text-[#8b968c] sm:px-6">
              <span>Affichage de {visibleContacts.length} sur {contacts.length}</span>
              <span className="font-mono">find · findOne · $regex</span>
            </div>
          </section>

          <aside className="space-y-6">
            <section className="rounded-2xl border border-[#e6e9e1] bg-white p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8a968c]">
                    Read · findOne
                  </p>
                  <h2 className="mt-2 text-lg font-semibold tracking-tight">
                    Fiche détaillée
                  </h2>
                </div>
                <span className="rounded-lg bg-[#f1f4ec] px-2 py-1 font-mono text-[10px] text-[#657861]">
                  _id
                </span>
              </div>
              <label
                htmlFor="contact-id"
                className="mt-5 block text-xs font-medium text-[#77837a]"
              >
                Sélectionner un identifiant
              </label>
              <select
                id="contact-id"
                value={selectedContact ? selectedId : ""}
                onChange={(event) => setSelectedId(event.target.value)}
                className="mt-2 w-full rounded-lg border border-[#e4e9e0] bg-[#fbfcfa] px-3 py-2.5 font-mono text-xs text-[#415247] outline-none focus:border-[#789866] focus:ring-2 focus:ring-[#789866]/15"
              >
                {contacts.length === 0 && <option value="">Aucun contact</option>}
                {contacts.map((contact) => (
                  <option key={contact.id} value={contact.id}>
                    {displayId(contact.id)} · {contact.prenom} {contact.nom}
                  </option>
                ))}
              </select>
              {selectedContact ? (
                <div className="mt-4 rounded-xl bg-[#f6f8f3] p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-sm font-bold text-[#527244] shadow-sm">
                      {initials(selectedContact)}
                    </span>
                    <div>
                      <p className="font-semibold">
                        {selectedContact.prenom} {selectedContact.nom}
                      </p>
                      <p className="mt-0.5 text-xs text-[#77837a]">
                        {selectedContact.age} ans
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 border-t border-[#e6ebdf] pt-3 text-sm text-[#657268]">
                    {selectedContact.courriel ?? "Courriel non renseigné"}
                  </p>
                  <p className="mt-2 break-all font-mono text-[10px] text-[#8b968c]">
                    {selectedContact.id}
                  </p>
                </div>
              ) : (
                <p className="mt-4 rounded-xl bg-[#f6f8f3] p-4 text-sm text-[#77837a]">
                  Aucun contact sélectionné.
                </p>
              )}
            </section>

            <section className="rounded-2xl border border-[#e6e9e1] bg-white p-5 sm:p-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8a968c]">
                  Write · updateOne
                </p>
                <h2 className="mt-2 text-lg font-semibold tracking-tight">
                  Modifier un contact
                </h2>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-xl bg-[#f6f8f3] px-4 py-3">
                <div>
                  <p className="text-sm font-semibold">Kefi Seif</p>
                  <p className="mt-1 text-xs text-[#89948b]">
                    devient Kefi Anis
                  </p>
                </div>
                <span className="text-lg text-[#96a38c]">→</span>
              </div>
              <button
                type="button"
                onClick={updateKefi}
                disabled={updated || !contacts.some((contact) => contact.prenom === "Seif")}
                className="mt-4 w-full rounded-lg bg-[#234b3a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#183c30] disabled:cursor-not-allowed disabled:bg-[#aab7aa]"
              >
                {updated ? "Prénom mis à jour" : "Mettre à jour le prénom"}
              </button>
            </section>

            <section className="rounded-2xl border border-[#f0ded2] bg-[#fffaf6] p-5 sm:p-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b18466]">
                  Write · deleteMany
                </p>
                <h2 className="mt-2 text-lg font-semibold tracking-tight">
                  Nettoyer la liste
                </h2>
              </div>
              <p className="mt-2 text-sm leading-5 text-[#8b7769]">
                Supprimer tous les contacts de moins de 5 ans.
              </p>
              <button
                type="button"
                onClick={deleteYoungContacts}
                disabled={!contacts.some((contact) => contact.age < 5)}
                className="mt-4 w-full rounded-lg border border-[#edcdb8] bg-white px-4 py-2.5 text-sm font-semibold text-[#a35f37] transition hover:bg-[#fff2e9] disabled:cursor-not-allowed disabled:border-[#e9e9e4] disabled:text-[#aeb4ad]"
              >
                {deletedCount > 0
                  ? `${deletedCount} contact(s) supprimé(s)`
                  : "Supprimer les moins de 5 ans"}
              </button>
            </section>
          </aside>
        </div>

        <footer className="mt-7 flex flex-col justify-between gap-2 border-t border-[#e4e8df] pt-5 text-xs text-[#8b968c] sm:flex-row sm:items-center">
          <p>Démo interactive · les changements restent dans le navigateur.</p>
          <p className="font-mono">MongoDB · contact · liste de contacts</p>
        </footer>
      </div>
    </main>
  );
}
