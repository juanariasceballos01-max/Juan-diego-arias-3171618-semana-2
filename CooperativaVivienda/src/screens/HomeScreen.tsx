import React, { useState, useMemo, useCallback } from 'react';
import { View, Text, FlatList, TextInput, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity, ScrollView } from 'react-native';
import { MEMBERS, UNITS, CONTRIBUTIONS, PROJECTS } from '../data/mockData';
import { MemberCard } from '../components/MemberCard';
import { UnitCard } from '../components/UnitCard';
import { ContributionCard } from '../components/ContributionCard';
import { ProjectCard } from '../components/ProjectCard';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme';

type TabType = 'members' | 'units' | 'contributions' | 'projects';

const HomeScreen = () => {
  const [activeTab, setActiveTab] = useState<TabType>('members');
  const [search, setSearch] = useState('');

  const filteredMembers = useMemo(() => {
    return MEMBERS.filter(m => 
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const filteredUnits = useMemo(() => {
    return UNITS.filter(u => 
      u.number.toLowerCase().includes(search.toLowerCase()) ||
      u.owner.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const filteredContributions = useMemo(() => {
    return CONTRIBUTIONS.filter(c => 
      c.month.toLowerCase().includes(search.toLowerCase()) ||
      c.status.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.status.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const getData = () => {
    switch (activeTab) {
      case 'members':
        return filteredMembers;
      case 'units':
        return filteredUnits;
      case 'contributions':
        return filteredContributions;
      case 'projects':
        return filteredProjects;
    }
  };

  const getRenderComponent = () => {
    switch (activeTab) {
      case 'members':
        return ({ item }: any) => <MemberCard item={item} />;
      case 'units':
        return ({ item }: any) => <UnitCard item={item} />;
      case 'contributions':
        return ({ item }: any) => <ContributionCard item={item} />;
      case 'projects':
        return ({ item }: any) => <ProjectCard item={item} />;
    }
  };

  const getEmptyMessage = () => {
    const messages = {
      members: 'No se encontraron miembros.',
      units: 'No se encontraron unidades.',
      contributions: 'No se encontraron contribuciones.',
      projects: 'No se encontraron proyectos.',
    };
    return messages[activeTab];
  };

  const renderEmpty = useCallback(() => (
    <Text style={styles.empty}>{getEmptyMessage()}</Text>
  ), [activeTab]);

  const data = getData();
  const renderItem = getRenderComponent();

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🏘️ Cooperativa Vivienda</Text>
        <TextInput
          style={styles.searchBar}
          placeholder="Buscar..."
          placeholderTextColor={COLORS.textSecondary}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.tabsContainer}
        contentContainerStyle={styles.tabsContent}
      >
        {(['members', 'units', 'contributions', 'projects'] as TabType[]).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => {
              setActiveTab(tab);
              setSearch('');
            }}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab === 'members' && '👥 Miembros'}
              {tab === 'units' && '🏠 Unidades'}
              {tab === 'contributions' && '💰 Cuotas'}
              {tab === 'projects' && '🔨 Proyectos'}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={renderEmpty}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: COLORS.background 
  },
  header: { 
    padding: SPACING.m, 
    backgroundColor: COLORS.white, 
    paddingTop: Platform.OS === 'ios' ? 60 : 40, 
    borderBottomWidth: 1, 
    borderBottomColor: COLORS.border,
    paddingBottom: SPACING.m,
  },
  headerTitle: { 
    ...TYPOGRAPHY.header, 
    color: COLORS.primary, 
    marginBottom: 10 
  },
  searchBar: { 
    height: 45, 
    backgroundColor: COLORS.background, 
    borderRadius: 10, 
    paddingHorizontal: 15, 
    borderWidth: 1, 
    borderColor: COLORS.border,
    color: COLORS.text,
    ...TYPOGRAPHY.body
  },
  tabsContainer: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  tabsContent: {
    paddingHorizontal: SPACING.m,
    paddingVertical: SPACING.s,
  },
  tab: {
    paddingHorizontal: SPACING.m,
    paddingVertical: SPACING.s,
    marginRight: SPACING.s,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  activeTabText: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  list: { 
    padding: SPACING.m,
    paddingBottom: SPACING.l,
  },
  empty: { 
    textAlign: 'center', 
    marginTop: 50, 
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary 
  }
});

export default HomeScreen;
