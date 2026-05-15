import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Project } from '../types';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme';

export const ProjectCard = ({ item }: { item: Project }) => (
  <View style={styles.card}>
    <View style={styles.header}>
      <Text style={styles.title}>{item.name}</Text>
      <View style={[styles.badge, { 
        backgroundColor: item.status === 'Completado' ? COLORS.success : 
                        item.status === 'En Progreso' ? COLORS.primary :
                        item.status === 'Planeado' ? COLORS.warning : COLORS.danger 
      }]}>
        <Text style={styles.badgeText}>{item.status}</Text>
      </View>
    </View>
    <Text style={styles.description}>{item.description}</Text>
    
    <View style={styles.progressContainer}>
      <Text style={styles.progressLabel}>Progreso: {item.progress}%</Text>
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${item.progress}%` }]} />
      </View>
    </View>

    <View style={styles.detailRow}>
      <Text style={styles.label}>Presupuesto:</Text>
      <Text style={styles.amount}>${item.budget.toLocaleString('es-CO')}</Text>
    </View>
    
    <View style={styles.dateRow}>
      <View>
        <Text style={styles.label}>Inicio:</Text>
        <Text style={styles.value}>{item.startDate}</Text>
      </View>
      <View>
        <Text style={styles.label}>Fin:</Text>
        <Text style={styles.value}>{item.endDate}</Text>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: { 
    backgroundColor: COLORS.card, 
    padding: SPACING.m, 
    borderRadius: 12, 
    elevation: 2,
    marginBottom: SPACING.s,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.s,
  },
  title: { 
    ...TYPOGRAPHY.title, 
    color: COLORS.primary,
    fontWeight: 'bold',
    flex: 1,
    marginRight: SPACING.s,
  },
  badge: { 
    paddingHorizontal: 8, 
    paddingVertical: 4, 
    borderRadius: 5 
  },
  badgeText: { 
    color: COLORS.white, 
    fontSize: 10, 
    fontWeight: 'bold' 
  },
  description: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginBottom: SPACING.m,
  },
  progressContainer: {
    marginBottom: SPACING.m,
  },
  progressLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.text,
    marginBottom: SPACING.s,
    fontWeight: 'bold',
  },
  progressBar: {
    height: 8,
    backgroundColor: COLORS.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginBottom: SPACING.s,
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  value: {
    ...TYPOGRAPHY.body,
    color: COLORS.text,
    fontWeight: 'bold',
  },
  amount: {
    ...TYPOGRAPHY.title,
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
