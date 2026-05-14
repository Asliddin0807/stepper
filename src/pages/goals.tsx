import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFitnessStore } from '../store/useParams';
import { Icons } from '../components/Icons';

export const Goals = () => {
  const { step, calories } = useFitnessStore();
  return (
    <ScrollView style={style.container}>
      <View style={style.container}>
        <Text style={style.text}>Kuzatuv</Text>
        <View style={style.items}>
          <View style={style.item}>
            <Icons name="flame" color="#D86CFD" size={70} />
            <View style={style.textGroup}>
              <Text style={style.text}>{calories}</Text>
              <Text style={{ ...style.text, fontSize: 17 }}>kcal</Text>
            </View>
            <Text
              style={{
                ...style.text,
                fontSize: 14,
                fontWeight: '500',
                color: 'gray',
              }}
            >
              Bugungi natija ko'ra o'rtacha kalorialar soni
            </Text>
          </View>
          <View style={style.item}>
            <Icons name="walk" color="#D86CFD" size={70} />
            <View style={style.textGroup}>
              <Text style={style.text}>{step}</Text>
              <Text style={{ ...style.text, fontSize: 17 }}>qadam</Text>
            </View>
            <Text
              style={{
                ...style.text,
                fontSize: 14,
                fontWeight: '500',
                color: 'gray',
              }}
            >
              Bugungi natija ko'ra o'rtacha qadamlar soni
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const style = StyleSheet.create({
  container: {
    padding: 10,
    flex: 1,
    backgroundColor: 'black',
  },
  text: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
  },

  items: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 20,
  },

  item: {
    width: '100%',
    borderWidth: 1,
    borderColor: 'white',
    padding: 10,
    borderRadius: 19,
  },

  textGroup: {
    flexDirection: 'row',
    gap: 4,
  },
});
