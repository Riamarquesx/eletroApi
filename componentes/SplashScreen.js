import React, { useEffect } from 'react' ;
import { View, ActivityIndicator, Image, StyleSheet } from 'react-native';


const StyleScheet = ({ navigation }) => {
    useEffect (() => {
        const timer = setTimeout (() => {
            navigation.replace ('Home');
        }, 4000);

        return () => clearTimeout(timer);
    }, [navigation]);

    return (
        <view style={Styles.aplashContainer}>
            <image source={{ uri:'https://japaohoje.com/wp-content/uploads/2024/12/winx-to-use-1280x640-1-jpg.webp' }} style={styles.splashImage} />
            <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />
        </view>
    );
};
const styles = StyleSheet.create ({
    splashContainer: {
        flex: 1 ,
        justifyContent: 'center' ,
        alignItems: 'center' ,
        backgroundColor: '#fff' ,
    },
    splashImage: {
        width: 150,
        height: 150,
        marginBottom: 20,
    },
});
export default SplashScreen;