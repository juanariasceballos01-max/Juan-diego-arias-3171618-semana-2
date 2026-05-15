import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Contribution } from '../types';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme';

export const ContributionCard = ({ item }: { item: Contribution }) => (
  <View style={styles.card}>
    <View style={styles.header}>
      <Text style={styles.month}>{item.month}</Text>
      <View style={[styles.badge, { 
        backgroundColor: item.status === 'Pagado' ? COLORS.success : 
                        item.status === 'Pendiente' ? COLORS.warning : COLORS.danger 
      }]}>
        <Text style={styles.badgeText}>{item.status}</Text>
      </View>
    </View>
    <View style={styles.detailRow}>
      <Text style={styles.label}>Monto:</Text>
      <Text style={styles.amount}>${item.amount.toLocaleString('es-CO')}</Text>
    </View>
    <View style={styles.detailRow}>
      <Text style={styles.label}>Vencimiento:</Text>
      <Text style={styles.value}>{item.dueDate}</Text>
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
    alignItems: 'center',
    marginBottom: SPACING.m,
  },
  month: { 
    ...TYPOGRAPHY.title, 
    color: COLORS.primary,
    fontWeight: 'bold',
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
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  label: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  value: {
    ...TYPOGRAPHY.body,
    color: COLORS.text,
    fontWeight: '500',
  },
  amount: {
    ...TYPOGRAPHY.title,
    color: COLORS.success,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
