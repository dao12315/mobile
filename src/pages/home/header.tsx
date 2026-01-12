import { Image, Pressable, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {IMAGES} from '../../assets/index.ts';
import { User } from '../../services/todo.service.ts';

const iconList = [
  'notifications-outline',
  'settings-outline',
  'search-outline',
];

type HeaderProp = {
  user : User;
}

const hasNotification = true;

export const Header = ({user}: HeaderProp) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        height: 50,
        backgroundColor: '#ffd0d6',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingEnd: 20,
        paddingStart: 20,
      }}
    >
      <View
        style={{
          backgroundColor: '#ffd0d6',
          flexDirection: 'row',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: 5,
        }}
      >
        <View
          style={{
            width: 45,
            height: 45,
            borderRadius: 25,
            borderWidth: 1,
            backgroundColor: '#a99195',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          <Image
            // source={require('../../assets/img/avatar.png')}
            source={IMAGES.avatar}
            style={{
              width: 45,
              height: 45,
              borderRadius: 25,
              borderWidth: 1,
              backgroundColor: '#a99195',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          />
          <View
            style={{
              position: 'absolute',
              right: -2,
              bottom: -2,
              backgroundColor: '#beb4b4ff',
              borderRadius: 13,
              borderWidth: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Icon name="pencil" color={'#dc4a4aff'} size={15} />
          </View>
        </View>
        <View>
          <Text style={{ color: '#dc4a4aff' }}>Xin Chao</Text>
          <Text>{user.name}</Text>
        </View>
      </View>

      <View
        style={{
          flexDirection: 'row',
          gap: 5,
        }}
      >
        {iconList.map(name => {
          const isNotification = name === 'notifications-outline';
          return (
            <Pressable
              key={name}
              style={({ pressed }) => [
                {
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  borderWidth: 1,
                  backgroundColor: '#a99195',
                  justifyContent: 'center',
                  alignItems: 'center',
                },
                pressed && { opacity: 0.3 }, 
              ]}
            >
              <Icon name={name} size={18} />
              {isNotification && hasNotification && (
                <View
                  style={{
                    position: 'absolute',
                    top: 6,
                    right: 6,
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: 'red',
                  }}
                />
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};
