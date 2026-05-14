import { Profiler } from 'react';
import {
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Icons } from '../components/Icons';

export const Timer = () => {
  const openLink = () => {
    Linking.openURL('https://asl-nur.vercel.app');
  };
  return (
    <View style={style.container}>
      <Text style={style.text}>Ishlab chiqaruvchi</Text>
      <View style={style.profile}>
        <View style={style.image_params}>
          <Image
            source={require('../images/profile-img.png')}
            width={50}
            height={50}
            style={style.image}
          />
          <Text style={{ ...style.text, fontSize: 25 }}>
            Asliddin Nuriddinov
          </Text>
          <View style={{ flexDirection: 'row' }}>
            {[1, 3, 4, 5, 6].map((_, idx) => (
              <Icons name="star" color="yellow" size={30} key={idx} />
            ))}
          </View>
          <Text
            style={{
              ...style.text,
              fontSize: 17,
              textAlign: 'justify',
              padding: 2,
              marginTop: 10,
            }}
          >
            Qadam o'lchash va odam sog'lig'ini o'lachash uchun dastur yaratildi
            yanada ko'proq funksiyalar qo'shilishi mumkun.
          </Text>
          <Pressable onPress={openLink} style={style.button}>
            <Text style={{ color: 'blue' }}>Nuriddinov Asliddin haqida...</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    padding: 10,
  },
  text: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 100,
  },

  profile: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },

  image_params: {
    borderRadius: 10,
    alignItems: 'center',
  },
  button: {
    backgroundColor: 'white',
    width: '100%',
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },
});
