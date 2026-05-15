import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Member } from '../types';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme';

export const MemberCard = ({ item }: { item: Member }) => (
  <View style={styles.card}>
    <View style={styles.row}>
      <Text style={styles.title}>{item.name}</Text>
      <View style={[styles.badge, { 
        backgroundColor: item.status === 'Activo' ? COLORS.success : 
                        item.status === 'Inactivo' ? COLORS.warning : COLORS.danger 
      }]}>
        <Text style={styles.badgeText}>{item.status}</Text>
      </View>
    </View>
    <Text style={styles.info}>📧 {item.email}</Text>
    <Text style={styles.info}>📱 {item.phone}</Text>
    <Text style={styles.info}>📅 Desde: {item.joinDate}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: { 
    backgroundColor: COLORS.card, 
    padding: SPACING.m, 
    borderRadius: 12, 
    elevation: 2,
    marginBottom: SPACING.s,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  row: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginBottom: SPACING.s,
  },
  title: { 
    ...TYPOGRAPHY.title, 
    color: COLORS.text,
    flex: 1,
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
  info: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginVertical: 2,
  },
});
