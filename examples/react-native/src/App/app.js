// free signals: https://194-242-56-10.sslip.io/m/gh
/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */

import React, {Component} from 'react';
import {View} from 'react-native';

import {Demo} from './Demo';

import PolyFillCrypto from './PolyFillCrypto';


export class App extends Component {
  render() {
    return (
      <View>
        <PolyFillCrypto />
        <Demo/>
      </View>
    );
  }
}
