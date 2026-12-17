
import React, { useState } from 'react';
import {
  View, Text, TextInput, ScrollView,
  StyleSheet, TouchableOpacity
} from 'react-native';

const jobs = [
  { title: 'Agent logistique', company: 'Entreprise Mauritanienne', city: 'Nouakchott', type: 'Débutant accepté' },
  { title: 'Assistant commercial', company: 'Commerce Général', city: 'Nouakchott', type: 'Sans expérience' },
  { title: 'Stagiaire informatique', company: 'Centre informatique', city: 'Nouadhibou', type: 'Stage' },
];

export default function App() {
  const [search, setSearch] = useState('');

  const filteredJobs = jobs.filter(job =>
    (job.title + job.company + job.city)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>🇲🇷 MauriJobs</Text>
        <Text style={styles.tagline}>Ton avenir commence ici.</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.heading}>Trouve ton premier emploi !</Text>
        <Text style={styles.subtitle}>
          Même sans diplôme ou expérience, commence ton avenir avec nous.
        </Text>

        <TextInput
          style={styles.search}
          placeholder="Rechercher un emploi..."
          value={search}
          onChangeText={setSearch}
        />

        <Text style={styles.section}>Explorer les emplois</Text>

        {filteredJobs.map((job, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.jobTitle}>{job.title}</Text>
            <Text style={styles.company}>{job.company}</Text>
            <Text style={styles.city}>📍 {job.city}</Text>
            <Text style={styles.tag}>{job.type}</Text>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Voir l'offre</Text>
            </TouchableOpacity>
          </View>
        ))}

        {filteredJobs.length === 0 && (
          <Text style={styles.subtitle}>Aucune offre trouvée.</Text>
        )}

        <Text style={styles.footer}>MauriJobs © 2026</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F8F4' },
  header: {
    backgroundColor: '#087A43',
    paddingTop: 65,
    paddingBottom: 30,
    paddingHorizontal: 22,
  },
  logo: { color: 'white', fontSize: 30, fontWeight: 'bold' },
  tagline: { color: 'white', marginTop: 8, fontSize: 15 },
  content: { padding: 20 },
  heading: { fontSize: 25, fontWeight: 'bold', color: '#123D29' },
  subtitle: { color: '#66736B', marginTop: 10, lineHeight: 22 },
  search: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginTop: 22,
    borderWidth: 1,
    borderColor: '#DCE7DF',
  },
  section: { fontSize: 20, fontWeight: 'bold', marginTop: 28, marginBottom: 14 },
  card: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E0EAE2',
  },
  jobTitle: { fontSize: 18, fontWeight: 'bold', color: '#087A43' },
  company: { marginTop: 8, fontWeight: '600' },
  city: { marginTop: 8, color: '#66736B' },
  tag: {
    color: '#087A43',
    backgroundColor: '#E5F5EA',
    padding: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 12,
  },
  button: {
    backgroundColor: '#087A43',
    padding: 12,
    borderRadius: 9,
    marginTop: 14,
    alignItems: 'center',
  },
  buttonText: { color: 'white', fontWeight: 'bold' },
  footer: { textAlign: 'center', marginTop: 25, marginBottom: 30, color: '#888' },
});
