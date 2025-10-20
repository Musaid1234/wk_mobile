import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  Pressable,
  Image,
  findNodeHandle,
  UIManager,
} from 'react-native';

interface Country {
  name: string;
  dial_code: string;
  code: string;
  flag: string;
  number_length: number;
}

interface CountryPickerDropdownProps {
  countries: Country[];
  selectedCountry: Country;
  onSelectCountry: (country: Country) => void;
}

const chevronIcon = require('../../../assets/images/Icons/Group.png');

const CountryPickerDropdown: React.FC<CountryPickerDropdownProps> = ({
  countries,
  selectedCountry,
  onSelectCountry,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ x: 0, y: 0, width: 160 });
  //@ts-ignore
  const toggleRef = useRef<TouchableOpacity>(null);

  const openDropdown = () => {
    const node = findNodeHandle(toggleRef.current);
    if (node) {
      UIManager.measureInWindow(node, (x, y, width, height) => {
        setDropdownPosition({ x, y: y + height, width });
        setIsOpen(true);
      });
    }
  };

  const handleSelectCountry = (country: Country) => {
    onSelectCountry(country);
    setIsOpen(false);
  };

  return (
    <View>
      <TouchableOpacity
        ref={toggleRef}
        style={styles.dropdownToggle}
        onPress={openDropdown}
      >
        <Text style={styles.flag}>{selectedCountry.flag}</Text>
        <Text style={styles.code}>{selectedCountry.dial_code}</Text>
        <Image source={chevronIcon} style={styles.chevronIcon} resizeMode="contain" />
      </TouchableOpacity>

      <Modal
        visible={isOpen}
        transparent
        animationType="none"
        onRequestClose={() => setIsOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setIsOpen(false)} />

        <View
          style={[
            styles.dropdownContainer,
            {
              top: dropdownPosition.y,
              left: dropdownPosition.x,
              width: dropdownPosition.width,
            },
          ]}
        >
          <FlatList
            data={countries}
            keyExtractor={(item) => item.code}
            style={styles.list}
            contentContainerStyle={{ paddingBottom: 10 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.item}
                onPress={() => handleSelectCountry(item)}
              >
                <Text style={styles.flag}>{item.flag}</Text>
                <Text style={styles.dialCode}>{item.dial_code}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>
    </View>
  );
};

export default CountryPickerDropdown;

const styles = StyleSheet.create({
  dropdownToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ddd',
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
    width: 110,
    paddingVertical: 13,
    justifyContent: 'space-between',
  },
  flag: {
    fontSize: 16,
  },
  code: {
    fontSize: 16,
    color: '#333',
    fontWeight: 600,
  },
  chevronIcon: {
    width: 12,
    height: 12,
  },
  backdrop: {
    flex: 1,
  },
  dropdownContainer: {
    position: 'absolute',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    maxHeight: 200,
    zIndex: 999,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
  },
  list: {
    paddingHorizontal: 10,
  },
  item: {
    flexDirection: 'row',
    paddingVertical: 8,
    alignItems: 'center',
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
  itemText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  dialCode: {
    fontSize: 16,
    marginLeft: 10,
    color: '#555',
    fontWeight: 600,
  },
});
