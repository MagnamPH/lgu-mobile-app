// app/index.jsx
import React, { useState } from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    SafeAreaView,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { styles } from '../styles';
import LoginForm from '../components/LoginForm';
import SignUpForm from '../components/SignUpForm';

export default function Index() {
    const [isLogin, setIsLogin] = useState(true);

    const handleSwitch = (value) => {
        setIsLogin(value);
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                style={styles.flex}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.container}>
                        {/* Logo */}
                        <View style={styles.logoContainer}>
                            <Image
                                source={require('../assets/tara.png')}
                                style={styles.logo}
                                resizeMode="contain"
                            />
                        </View>

                        <Text style={styles.title}>
                            {isLogin ? 'Welcome Back!' : 'Create Account'}
                        </Text>

                        <Text style={styles.subtitle}>
                            {isLogin
                                ? 'Sign in to continue to your account'
                                : 'Create an account to get started'}
                        </Text>

                        {/* Login / Signup switch */}
                        <View style={styles.switchContainer}>
                            <TouchableOpacity
                                style={[styles.switchButton, isLogin && styles.activeSwitch]}
                                onPress={() => handleSwitch(true)}
                                activeOpacity={0.8}
                            >
                                <Text
                                    style={[
                                        styles.switchText,
                                        isLogin && styles.activeSwitchText,
                                    ]}
                                >
                                    Login
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.switchButton, !isLogin && styles.activeSwitch]}
                                onPress={() => handleSwitch(false)}
                                activeOpacity={0.8}
                            >
                                <Text
                                    style={[
                                        styles.switchText,
                                        !isLogin && styles.activeSwitchText,
                                    ]}
                                >
                                    Sign Up
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {/* Form - Conditional rendering with key to force remount */}
                        <View key={isLogin ? 'login' : 'signup'}>
                            {isLogin ? <LoginForm /> : <SignUpForm />}
                        </View>

                        <Text style={styles.bottomText}>
                            {isLogin ? "Don't have an account? " : 'Already have an account? '}
                            <Text
                                style={styles.bottomLink}
                                onPress={() => handleSwitch(!isLogin)}
                            >
                                {isLogin ? 'Sign Up' : 'Login'}
                            </Text>
                        </Text>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}