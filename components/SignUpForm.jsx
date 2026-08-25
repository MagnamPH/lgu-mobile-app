// components/SignUpForm.jsx
import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { styles } from '../styles';

const SignUpForm = () => {
    const [showPassword, setShowPassword] = useState(false);
    const emailInputRef = useRef(null);
    const passwordInputRef = useRef(null);

    const togglePasswordVisibility = () => {
        setShowPassword(prev => !prev);
    };

    return (
        <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1 }}
        >
            <ScrollView 
                style={styles.formScrollView}
                contentContainerStyle={styles.formScrollContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.formCard}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Full Name</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter your full name"
                            placeholderTextColor="#9AA8A8"
                            autoCapitalize="words"
                            returnKeyType="next"
                            onSubmitEditing={() => emailInputRef.current?.focus()}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Email Address</Text>
                        <TextInput
                            ref={emailInputRef}
                            style={styles.input}
                            placeholder="Enter your email"
                            placeholderTextColor="#9AA8A8"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                            returnKeyType="next"
                            onSubmitEditing={() => passwordInputRef.current?.focus()}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Password</Text>
                        <View style={styles.passwordWrapper}>
                            <TextInput
                                ref={passwordInputRef}
                                style={styles.passwordInput}
                                placeholder="Enter your password"
                                placeholderTextColor="#9AA8A8"
                                secureTextEntry={!showPassword}
                                autoCapitalize="none"
                                returnKeyType="done"
                            />
                            <TouchableOpacity
                                onPress={togglePasswordVisibility}
                                style={styles.showButton}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.showText}>
                                    {showPassword ? 'Hide' : 'Show'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <TouchableOpacity
                        style={styles.primaryButton}
                        activeOpacity={0.85}
                    >
                        <Text style={styles.primaryButtonText}>Create Account</Text>
                    </TouchableOpacity>

    

                    
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

export default SignUpForm;