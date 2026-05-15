import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Unit } from '../types';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme';

export const UnitCard = ({ item }: { item: Unit }) => (
  <View style={styles.card}>
    <View style={styles.header}>
      <Text style={styles.title}>Apartamento {item.number}</Text>
      <View style={[styles.badge, { 
        backgroundColor: item.status === 'Ocupado' ? COLORS.primary : 
                        item.status === 'Disponible' ? COLORS.success : COLORS.warning 
      }]}>
        <Text style={styles.badgeText}>{item.status}</Text>
      </View>
    </View>
    <View style={styles.detailRow}>
      <Text style={styles.label}>Piso:</Text>
      <Text style={styles.value}>{item.floor}</Text>
    </View>
    <View style={styles.detailRow}>
      <Text style={styles.label}>Área:</Text>
      <Text style={styles.value}>{item.area} m²</Text>
    </View>
    <View style={styles.detailRow}>
      <Text style={styles.label}>Propietario:</Text>
      <Text style={styles.value}>{item.owner}</Text>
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
  title: { 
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
    paddingVertical: 4,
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
    fontWeight: 'bold',
  },
});
