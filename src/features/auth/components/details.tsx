/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

const Details = () => {
  return (
    <>
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 4,
          marginLeft: 20,
        }}
      >
        <Image
          source={require('../../../../assets/icons/like.png')}
          style={{ width: 25, height: 25 }}
        />
        <Text
          style={{
            color: '#949494',
            fontSize: 18,
            fontFamily: 'Roboto-Regular',
          }}
        >
          Like this application
        </Text>
      </View>
      <View
        style={{
          backgroundColor: '#f9faff',
          height: '100%',
          padding: 20,
          gap: 30,
        }}
      >
        <TouchableOpacity>
          <Text
            style={{
              color: '#72aed4',
              fontSize: 18,
              fontWeight: 400,
              fontFamily: 'Roboto-Regular',
            }}
          >
            Get a Facebook account
          </Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text
            style={{
              color: '#72aed4',
              fontSize: 18,
              fontWeight: 400,
              fontFamily: 'Roboto-Regular',
            }}
          >
            Forgot your password?
          </Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <View style={{ display: 'flex', flexDirection: 'row', gap: 5 }}>
            <Image
              source={require('../../../../assets/icons/flat.png')}
              style={{ width: 25, height: 25 }}
            />
            <Text
              style={{
                color: '#72aed4',
                fontSize: 18,
                fontWeight: 400,
                fontFamily: 'Roboto-Regular',
              }}
            >
              Languages
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default Details;
