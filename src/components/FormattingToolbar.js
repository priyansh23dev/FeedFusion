// src/components/FormattingToolbar.js
import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const FormattingToolbar = ({ onFormat }) => {
  const formats = [
    { icon: 'format-bold', action: 'bold' },
    { icon: 'format-italic', action: 'italic' },
    { icon: 'format-underline', action: 'underline' },
    { icon: 'format-list-bulleted', action: 'bullet' },
    { icon: 'format-list-numbered', action: 'number' },
    { icon: 'link', action: 'link' },
  ];

  return (
    <View style={styles.container}>
      {formats.map((format) => (
        <TouchableOpacity 
          key={format.action}
          style={styles.button}
          onPress={() => onFormat(format.action)}
        >
          <Icon name={format.icon} size={24} color="#6200EE" />
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  button: {
    padding: 8,
  },
});

export default FormattingToolbar;