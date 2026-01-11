import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Polygon } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

interface Props {
  topColor?: string;
  bottomColor?: string;
}

const DiagonalBackground: React.FC<Props> = ({
  topColor = '#33a94f',
  bottomColor = '#ffffff',
}) => {
  return (
    <View style={StyleSheet.absoluteFill}>
      {/* TOP COLOR */}
      <View style={[styles.top, { backgroundColor: topColor }]} />

      {/* BOTTOM COLOR */}
      <View style={[styles.bottom, { backgroundColor: bottomColor }]} />

      {/* DIAGONAL CUT */}
      <Svg height={height} width={width} style={StyleSheet.absoluteFill}>
        <Polygon
          points={`0,${height * 0.45} ${width},${height * 0.35} ${width},0 0,0`}
          fill={topColor}
        />
      </Svg>
    </View>
  );
};

export default DiagonalBackground;

const styles = StyleSheet.create({
  top: {
    position: 'absolute',
    width: '100%',
    height: '50%',
    top: 0,
  },
  bottom: {
    position: 'absolute',
    width: '100%',
    height: '50%',
    bottom: 0,
  },
});
