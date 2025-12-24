/*  
 * FILE: /app/(tabs)/library.tsx  
 * Enhanced with decorative header and daily shloka
 * ================================================================= 
 */ 
import { STOTRAS, Stotra } from '@/data/stotras';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import React, { useMemo } from 'react';
import { FlatList, Platform, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Daily Shlokas - rotates based on day of year
const DAILY_SHLOKAS = [
  {
    sanskrit: "ॐ नमः शिवाय",
    translation: "I bow to Lord Shiva, the auspicious one",
  },
  {
    sanskrit: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
    translation: "O Lord with curved trunk and great body,\nwith brilliance of a million suns —\nRemove all obstacles from my endeavors, always",
  },
  {
    sanskrit: "सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः।\nसर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत्॥",
    translation: "May all be happy, may all be free from illness.\nMay all see auspiciousness, may none suffer",
  },
  {
    sanskrit: "असतो मा सद्गमय।\nतमसो मा ज्योतिर्गमय।\nमृत्योर्मा अमृतं गमय॥",
    translation: "Lead me from untruth to truth,\nfrom darkness to light,\nfrom death to immortality",
  },
  {
    sanskrit: "ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं।\nभर्गो देवस्य धीमहि।\nधियो यो नः प्रचोदयात्॥",
    translation: "We meditate on the glory of that Creator,\nWho has created the Universe,\nMay He illuminate our intellect",
  },
  {
    sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥",
    translation: "You have the right to work only, never to its fruits.\nLet not the fruits be your motive,\nnor be attached to inaction",
  },
  {
    sanskrit: "योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय।\nसिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते॥",
    translation: "Perform actions established in yoga,\nabandoning attachment, O Arjuna.\nBe equal in success and failure —\nsuch equanimity is called yoga",
  },
];

export default function LibraryScreen() {
  // Get daily shloka based on day of year
  const dailyShloka = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - start.getTime();
    const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
    return DAILY_SHLOKAS[dayOfYear % DAILY_SHLOKAS.length];
  }, []);

  const renderHeader = () => (
    <View style={libStyles.headerContainer}>
      {/* Gradient Header */}
      <LinearGradient
        colors={['#1a1a2e', '#16213e', '#0f3460']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={libStyles.headerGradient}
      >
        <Text style={libStyles.omSymbol}>ॐ</Text>
        <Text style={libStyles.headerTitle}>Sacred Library</Text>
        <Text style={libStyles.headerSubtitle}>{STOTRAS.length} Divine Texts</Text>
      </LinearGradient>

      {/* Daily Shloka Card */}
      <View style={libStyles.shlokaCard}>
        <View style={libStyles.shlokaHeader}>
          <Text style={libStyles.shlokaLabel}>✨ Today's Shloka</Text>
        </View>
        <Text style={libStyles.shlokaSanskrit}>{dailyShloka.sanskrit}</Text>
        <Text style={libStyles.shlokaTranslation}>{dailyShloka.translation}</Text>
      </View>

      {/* Section divider */}
      <View style={libStyles.sectionDivider}>
        <View style={libStyles.dividerLine} />
        <Text style={libStyles.dividerText}>Browse Collection</Text>
        <View style={libStyles.dividerLine} />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={libStyles.container}>
      <StatusBar 
        barStyle="light-content"
        backgroundColor="#121212"
        translucent={false}
      />
       
      <FlatList 
        data={STOTRAS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={libStyles.listContentContainer}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }: { item: Stotra }) => (
          <Link href={`/stotra/${item.id}`} asChild>
            <TouchableOpacity style={libStyles.listItem}>
              <Text style={libStyles.title}>{item.title}</Text>
            </TouchableOpacity>
          </Link>
        )}
       />
    </SafeAreaView>
  );
}

const libStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  // Header styles
  headerContainer: {
    marginBottom: 10,
  },

  headerGradient: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#0f3460',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },

  omSymbol: {
    fontSize: 48,
    color: '#FFD700',
    marginBottom: 8,
    textShadowColor: 'rgba(255, 215, 0, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
    letterSpacing: 1,
  },

  headerSubtitle: {
    fontSize: 14,
    color: '#8892b0',
    fontWeight: '500',
  },

  // Shloka card styles
  shlokaCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    borderLeftWidth: 3,
    borderLeftColor: '#FFD700',
  },

  shlokaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  shlokaLabel: {
    fontSize: 12,
    color: '#FFD700',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  shlokaSanskrit: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '600',
    marginBottom: 8,
    lineHeight: 28,
    textAlign: 'center',
  },

  shlokaTranslation: {
    fontSize: 13,
    color: '#AAAAAA',
    fontStyle: 'italic',
    lineHeight: 20,
    textAlign: 'center',
  },

  // Section divider
  sectionDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#333333',
  },

  dividerText: {
    color: '#666666',
    fontSize: 12,
    fontWeight: '500',
    marginHorizontal: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  // List styles
  listContentContainer: {
    paddingTop: 20,
    paddingBottom: 40,
    paddingHorizontal: 16,
  },
  
  listItem: {
    backgroundColor: '#2C2C2C',
    padding: 25,
    marginVertical: 8,
    marginHorizontal: 0,
    borderRadius: 10,
    alignItems: 'center',
    minHeight: 60,
  },
  
  title: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '600',
    textAlign: 'center',
  },
});