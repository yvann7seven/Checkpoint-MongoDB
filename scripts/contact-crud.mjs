import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error(
    "MONGODB_URI is missing. Set it in .env.local using your rotated MongoDB credentials.",
  );
}

const databaseName = "contact";
const collectionName = "liste de contacts";
const seedContacts = [
  { nom: "Ben", prenom: "Moris", courriel: "ben@gmail.com", age: 26 },
  { nom: "Kefi", prenom: "Seif", courriel: "kefi@gmail.com", age: 15 },
  {
    nom: "Emilie",
    prenom: "brouge",
    courriel: "emilie.b@gmail.com",
    age: 40,
  },
  { nom: "Alex", prenom: "Brown", age: 4 },
  { nom: "Denzel", prenom: "Washington", age: 3 },
];

function printDocuments(title, documents) {
  console.log(`\n${title}`);
  console.log(
    JSON.stringify(
      documents.map(({ _id, ...contact }) => ({
        _id: _id.toString(),
        ...contact,
      })),
      null,
      2,
    ),
  );
}

const client = new MongoClient(uri);

try {
  await client.connect();

  const database = client.db(databaseName);
  const existingCollection = await database
    .listCollections({ name: collectionName }, { nameOnly: true })
    .hasNext();

  if (!existingCollection) {
    await database.createCollection(collectionName);
  }

  const contacts = database.collection(collectionName);
  const existingCount = await contacts.countDocuments();

  if (existingCount > 0) {
    throw new Error(
      `The "${collectionName}" collection already contains ${existingCount} document(s). Use an empty collection to avoid duplicate inserts.`,
    );
  }

  const { insertedIds } = await contacts.insertMany(seedContacts);
  printDocuments("Liste complète après insertion :", await contacts.find({}).toArray());

  const selectedContact = await contacts.findOne({ _id: insertedIds[0] });
  printDocuments("Contact affiché par son identifiant :", [selectedContact]);

  printDocuments(
    "Contacts âgés de plus de 18 ans :",
    await contacts.find({ age: { $gt: 18 } }).toArray(),
  );

  printDocuments(
    'Contacts âgés de plus de 18 ans dont le nom contient "ah" :',
    await contacts
      .find({
        age: { $gt: 18 },
        nom: { $regex: "ah", $options: "i" },
      })
      .toArray(),
  );

  const updateResult = await contacts.updateOne(
    { nom: "Kefi", prenom: "Seif" },
    { $set: { prenom: "Anis" } },
  );

  if (updateResult.matchedCount !== 1 || updateResult.modifiedCount !== 1) {
    throw new Error("Could not update the contact Kefi Seif to Kefi Anis.");
  }

  const deleteResult = await contacts.deleteMany({ age: { $lt: 5 } });
  console.log(`\nContacts supprimés (moins de 5 ans) : ${deleteResult.deletedCount}`);

  printDocuments("Liste complète après modification et suppression :", await contacts.find({}).toArray());
} finally {
  await client.close();
}
