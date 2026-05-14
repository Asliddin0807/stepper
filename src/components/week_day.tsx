import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { Icons } from './Icons';
import {
  accelerometer,
  setUpdateIntervalForType,
  SensorTypes,
} from 'react-native-sensors';
import { useEffect, useState } from 'react';
import { useFitnessStore } from '../store/useParams';

interface Params {
  fill: any;
}

function estimateHeartRate(
  speedKmh: number,
  calories: number,
  timeMinutes: number,
) {
  let base = 65; // покой

  // скорость влияет сильнее всего
  if (speedKmh < 0.1) base = 65;
  else if (speedKmh < 2) base = 80;
  else if (speedKmh < 5) base = 110;
  else if (speedKmh < 10) base = 140;
  else base = 160;

  // калории добавляют нагрузку
  base += Math.min(calories / 10, 20);

  // длительность немного снижает (адаптация организма)
  base -= Math.min(timeMinutes / 30, 10);

  // ограничим диапазон
  if (base < 60) base = 60;
  if (base > 190) base = 190;

  return Math.round(base);
}

export const CircleComponent = () => {
  const [steps, setSteps] = useState(0);

  const setStep = useFitnessStore(s => s.setStep);
  const setKcal = useFitnessStore(s => s.setCalories);

  const goal = 10000;
  const calories = steps * 0.04;
  const km = steps * 0.0007; //fixed 2
  const timeMinutes = 40;
  const speed = km / (timeMinutes / 60); // fixed 1
  const speedKmh = speed / 1000;

  const bpm = estimateHeartRate(speedKmh, calories, timeMinutes);
  const all_params = [
    `${calories.toFixed(1)} kcal`,
    `${timeMinutes} mins`,
    `${km.toFixed(2)} km`,
    `${speed.toFixed(1)} m/h`,
  ];
  const icons_data = [
    {
      icon: 'flame',
    },
    {
      icon: 'stopwatch',
    },
    {
      icon: 'flag',
    },
    {
      icon: 'walk',
    },
  ];

  useEffect(() => {
    setUpdateIntervalForType(SensorTypes.accelerometer, 200);

    let lastMagnitude = 0;
    let lastStepTime = 0;

    const subscription = accelerometer.subscribe(({ x, y, z }) => {
      const magnitude = Math.sqrt(x * x + y * y + z * z);

      const diff = Math.abs(magnitude - lastMagnitude);

      const now = Date.now();

      // 👣 detect step
      if (diff > 1.2 && now - lastStepTime > 400) {
        setSteps(prev => prev + 1);
        lastStepTime = now;
      }

      lastMagnitude = magnitude;
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    setStep(steps);
    setKcal(calories);
  }, [steps]);
  
  return (
    <ScrollView>
      <View style={style.container}>
        <AnimatedCircularProgress
          size={300}
          width={15}
          fill={(steps / goal) * 100}
          tintColor="#CDC8FD"
          backgroundColor="white"
        >
          {({ fill }: Params) => (
            <View style={{ alignItems: 'center' }}>
              <Icons name={'footsteps-outline'} size={50} color={'#D86CFD'} />
              <Text
                style={{ fontSize: 80, fontWeight: 'bold', color: 'white' }}
              >
                {steps}
              </Text>
              <Text style={{ fontSize: 14, color: 'gray' }}>
                of {goal} steps
              </Text>
            </View>
          )}
        </AnimatedCircularProgress>
        <View style={style.params}>
          <View style={style.items}>
            {icons_data.map((item, idx) => (
              <View style={style.items_params} key={idx}>
                <Icons name={item.icon} color="white" size={40} />
                <Text style={style.items_text}>{all_params[idx]}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={style.footer}>
          <View style={style.footer_params}>
            <View style={style.footer_item}>
              <Icons name={'moon'} size={40} color={'white'} />
              <View style={{ flexDirection: 'column' }}>
                <Text style={style.item_text}>8h 13 min</Text>
                <Text style={{ fontSize: 12, color: 'gray' }}>
                  last sleep cycle
                </Text>
              </View>
            </View>
            <View style={style.footer_item}>
              <Icons name={'heart'} size={40} color={'white'} />
              <Text style={style.item_text}>{bpm} bpm</Text>
            </View>
          </View>
          <View style={style.win}>
            <Icons name={'trophy'} size={60} color={'white'} />
            <Text style={{ ...style.item_text, fontSize: 18 }}>
              10 days streek
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const style = StyleSheet.create({
  container: {
    flexDirection: 'column',
    marginTop: 5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black',
  },

  params: {
    margin: 10,
    padding: 5,
  },

  items: {
    width: '100%',
    marginTop: 40,
    padding: 15,
    backgroundColor: '#2B2A32',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 12,
  },

  items_params: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },

  items_text: {
    marginTop: 10,
    color: 'white',
    fontSize: 16,
  },

  footer: {
    flexDirection: 'row',
    gap: 15,
    padding: 10,
  },

  footer_params: {
    flexDirection: 'column',
  },

  footer_item: {
    width: 190,
    borderWidth: 1,
    backgroundColor: '#151415',
    flexDirection: 'row',
    gap: 10,
    borderRadius: 14,
    borderColor: 'gray',
    padding: 15,
    alignItems: 'center',
    margin: 6,
  },

  win: {
    backgroundColor: '#D86CFD',
    flexDirection: 'column',
    padding: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  item_text: {
    color: 'white',
    fontSize: 20,
  },
});
