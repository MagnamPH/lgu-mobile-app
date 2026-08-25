// styles/index.js
import { StyleSheet } from 'react-native';

export const TEAL = '#3D7F7F';
export const DARK_TEAL = '#2F6666';
export const LIGHT_TEAL = '#E8F2F2';
export const TEXT = '#243535';
export const MUTED = '#718181';

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F7FAFA',
    },

    flex: {
        flex: 1,
    },

    scrollContent: {
        flexGrow: 1,
        paddingVertical: 35,
        paddingHorizontal: 22,
        justifyContent: 'center',
    },

    container: {
        width: '100%',
        maxWidth: 430,
        alignSelf: 'center',
    },

    logoContainer: {
        alignSelf: 'center',
        width: 105,
        height: 105,
        borderRadius: 28,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
        shadowColor: '#2F6666',
        shadowOffset: {
            width: 0,
            height: 7,
        },
        shadowOpacity: 0.14,
        shadowRadius: 15,
        elevation: 6,
    },

    logo: {
        width: 82,
        height: 82,
    },

    title: {
        fontSize: 30,
        fontWeight: '800',
        color: TEXT,
        textAlign: 'center',
        letterSpacing: -0.5,
    },

    subtitle: {
        fontSize: 14,
        color: MUTED,
        textAlign: 'center',
        marginTop: 7,
        marginBottom: 24,
        lineHeight: 20,
    },

    switchContainer: {
        flexDirection: 'row',
        backgroundColor: LIGHT_TEAL,
        borderRadius: 14,
        padding: 4,
        marginBottom: 16,
    },

    switchButton: {
        flex: 1,
        paddingVertical: 11,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 11,
    },

    activeSwitch: {
        backgroundColor: TEAL,
        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.12,
        shadowRadius: 4,
        elevation: 2,
    },

    switchText: {
        fontSize: 14,
        fontWeight: '700',
        color: DARK_TEAL,
    },

    activeSwitchText: {
        color: '#FFFFFF',
    },

    formCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 22,
        padding: 22,
        shadowColor: '#244848',
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.09,
        shadowRadius: 18,
        elevation: 5,
    },

    inputGroup: {
        marginBottom: 16,
    },

    label: {
        fontSize: 13,
        fontWeight: '700',
        color: TEXT,
        marginBottom: 8,
    },

    input: {
        height: 50,
        borderWidth: 1,
        borderColor: '#D9E3E3',
        borderRadius: 12,
        paddingHorizontal: 15,
        color: TEXT,
        backgroundColor: '#FBFDFD',
        fontSize: 14,
    },

    passwordWrapper: {
        height: 50,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#D9E3E3',
        borderRadius: 12,
        backgroundColor: '#FBFDFD',
    },

    passwordInput: {
        flex: 1,
        height: '100%',
        paddingHorizontal: 15,
        color: TEXT,
        fontSize: 14,
    },

    showButton: {
        paddingHorizontal: 14,
    },

    showText: {
        color: TEAL,
        fontSize: 12,
        fontWeight: '800',
    },

    forgotButton: {
        alignSelf: 'flex-end',
        marginTop: -4,
        marginBottom: 18,
    },

    forgotText: {
        color: TEAL,
        fontSize: 12,
        fontWeight: '700',
    },

    primaryButton: {
        height: 52,
        borderRadius: 13,
        backgroundColor: TEAL,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: TEAL,
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.22,
        shadowRadius: 8,
        elevation: 4,
    },

    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '800',
    },

    dividerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 20,
    },

    divider: {
        flex: 1,
        height: 1,
        backgroundColor: '#E4EBEB',
    },

    orText: {
        color: '#91A0A0',
        fontSize: 11,
        fontWeight: '700',
        marginHorizontal: 12,
    },

    secondaryButton: {
        height: 48,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#BFD1D1',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
    },

    secondaryButtonText: {
        color: DARK_TEAL,
        fontSize: 14,
        fontWeight: '700',
    },

    bottomText: {
        textAlign: 'center',
        marginTop: 20,
        color: MUTED,
        fontSize: 13,
    },

    bottomLink: {
        color: TEAL,
        fontWeight: '800',
    },

    formScrollView: {
    flex: 1,
    width: '100%',
},

formScrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
},

// Also add this to ensure the form card has proper spacing
formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 22,
    shadowColor: '#244848',
    shadowOffset: {
        width: 0,
        height: 8,
    },
    shadowOpacity: 0.09,
    shadowRadius: 18,
    elevation: 5,
    marginBottom: 10, // Add this line
},



});