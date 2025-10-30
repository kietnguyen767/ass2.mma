import { Ionicons } from '@expo/vector-icons';
import debounce from 'lodash.debounce';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from '../../utils/constants';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onSearch?: (text: string) => void;
}

export const SearchBar = React.memo(
  ({ value, onChangeText, placeholder = 'Search products...', onSearch }: SearchBarProps) => {
    const [focused, setFocused] = useState(false);

    const debouncedSearch = useMemo(
      () =>
        debounce((text: string) => {
          onSearch?.(text);
        }, 350),
      [onSearch]
    );

    useEffect(() => () => debouncedSearch.cancel(), [debouncedSearch]);

    const handleChangeText = useCallback(
      (text: string) => {
        onChangeText(text);
        debouncedSearch(text);
      },
      [onChangeText, debouncedSearch]
    );

    const handleClear = () => {
      onChangeText('');
      debouncedSearch.cancel();
      onSearch?.('');
    };

    return (
      <View style={[styles.container, focused && styles.containerFocused]}>
        <Ionicons name="search" size={20} color={COLORS.textLight} style={styles.icon} />

        <TextInput
          style={styles.input}
          value={value}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textLight}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChangeText={handleChangeText}
          returnKeyType="search"
          onSubmitEditing={() => onSearch?.(value)}
        />

        {value.length > 0 && (
          <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
            <Ionicons name="close" size={18} color={COLORS.textLight} />
          </TouchableOpacity>
        )}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    elevation: 3,
    borderWidth: 1,
    borderColor: 'transparent',

    // ❌ bỏ margin ở đây → layout bị đẩy lệch FlatList
    // marginHorizontal: SPACING.md,
    // marginVertical: SPACING.sm,
  },
  containerFocused: {
    borderColor: COLORS.primary,
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 5,
  },
  icon: {
    marginRight: SPACING.sm,
  },
  input: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
  },
  clearButton: {
    padding: SPACING.xs,
  },
});
