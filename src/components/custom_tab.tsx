import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function CustomTabBar({ state, navigation }: any) {
  return (
    <View style={styles.wrapper}>
      {/* TAB BAR */}
      <View style={styles.container}>
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;
          let iconName = '';
          if (route.name == 'Home') {
            iconName = 'home';
          } else if (route.name == 'Goals') {
            iconName = 'emoji-events';
          } else if (route.name == 'Author') {
            iconName = 'person';
          }
          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          // пропускаем центр
          if (index === 1) return <View key={route.name} style={{ flex: 1 }} />;

          return (
            <TouchableOpacity
              key={route.name}
              onPress={onPress}
              style={styles.tab}
            >
              <Icon
                name={iconName}
                size={24}
                color={isFocused ? '#B4AFEF' : '#999'}
              />
              <Text style={{ fontSize: 10, color: '#999' }}>{route.name}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* ЦЕНТРАЛЬНАЯ КНОПКА (ДУГА) */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('Home')}
      >
        <Icon name={'home'} size={34} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    alignItems: 'center',
  },

  container: {
    flexDirection: 'row',
    height: 100,
    width: '100%',
    backgroundColor: 'white',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },

  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  fab: {
    position: 'absolute',
    top: -30,
    width: 85,
    height: 85,
    borderRadius: 42.5,
    backgroundColor: '#B4AFEF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
  },
});
