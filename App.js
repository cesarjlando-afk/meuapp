import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const emojis = ['🐶', '🐱', '🐶', '🐱']; // pares simples

export default function App() {
  const [cards, setCards] = useState(
    emojis.map((emoji, index) => ({
      id: index,
      emoji,
      revealed: false,
    }))
  );

  const [selected, setSelected] = useState([]);

  const handlePress = (card) => {
    if (card.revealed || selected.length === 2) return;

    const updatedCards = cards.map((c) =>
      c.id === card.id ? { ...c, revealed: true } : c
    );
    setCards(updatedCards);

    const newSelected = [...selected, card];
    setSelected(newSelected);

    if (newSelected.length === 2) {
      setTimeout(() => {
        const [first, second] = newSelected;
        if (first.emoji !== second.emoji) {
          setCards((prev) =>
            prev.map((c) =>
              c.id === first.id || c.id === second.id
                ? { ...c, revealed: false }
                : c
            )
          );
        }
        setSelected([]);
      }, 1000);
    }
  };

  return (
    <View style={styles.container}>
      {cards.map((card) => (
        <TouchableOpacity
          key={card.id}
          style={styles.card}
          onPress={() => handlePress(card)}
        >
          <Text style={styles.emoji}>{card.revealed ? card.emoji : '❓'}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 100,
  },
  card: {
    width: 80,
    height: 80,
    margin: 10,
    backgroundColor: '#eee',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  emoji: {
    fontSize: 32,
  },
});
