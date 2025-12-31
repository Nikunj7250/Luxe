import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SvgXml } from 'react-native-svg';

interface Props {
  icon: string;      // SVG XML string
  count?: number;
  onPress: () => void;
}

const HeaderAction = ({ icon, count, onPress }: Props) => {
  return (
    <TouchableOpacity style={styles.btn} onPress={onPress} hitSlop={10}>
      <SvgXml xml={icon} width={22} height={22} />

      {!!count && count > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{count}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default memo(HeaderAction);

const styles = StyleSheet.create({
  btn: {
    marginLeft: 14,
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: 'red',
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
});
