// App.js
import * as React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  Platform,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { NavigationContainer } from '@react-navigation/native';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
} from '@react-navigation/drawer';

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const Drawer = createDrawerNavigator();

const WELCOME_KEY = 'WELCOME_SHOWN_V1';
const TOP_INSET = Platform.OS === 'android' ? (StatusBar.currentHeight || 0) : 0;
const BOTTOM_INSET = Platform.OS === 'android' ? 24 : 0;

/* =============== WSPÓLNY NAGŁÓWEK =============== */
function AppHeader({ title, navigation }) {
  return (
    <View style={styles.header}>
      {navigation ? (
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.openDrawer()}
        >
          <Text style={styles.menuButtonText}>≡</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.menuButton} />
      )}

      <Text style={styles.headerTitle} numberOfLines={1}>
        {title}
      </Text>

      <View style={styles.headerRightSpacer} />
    </View>
  );
}

/* =============== EKRAN POWITALNY (REGULAMIN) =============== */
function WelcomeScreen({ onAccept }) {
  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <View style={styles.screen}>
        <View style={styles.welcomeHeader}>
          <Text style={styles.welcomeTitle}>Regulamin aplikacji</Text>
          <Text style={styles.welcomeSubtitle}>
            Ten ekran pojawia się tylko przy pierwszym uruchomieniu.
          </Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.welcomeContent}>
          <Text style={styles.welcomeText}>
            1. Aplikacja służy do rozwiązywania quizów i prezentacji wyników.
            {'\n\n'}
            2. Wyniki mogą być przechowywane lokalnie na urządzeniu.
            {'\n\n'}
            3. Zabrania się wykorzystywania aplikacji w sposób sprzeczny z prawem.
            {'\n\n'}
            4. Korzystając z aplikacji akceptujesz regulamin i politykę prywatności.
            {'\n\n'}
            5. Ekran regulaminu jest wyświetlany tylko raz (pierwsze uruchomienie).
          </Text>
        </ScrollView>

        <SafeAreaView edges={['bottom']} style={styles.welcomeFooterBar}>
          <TouchableOpacity style={styles.welcomeButton} onPress={onAccept} activeOpacity={0.85}>
            <Text style={styles.welcomeButtonText}>Akceptuję i przechodzę dalej</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </View>
    </SafeAreaView>
  );
}

/* =============== EKRAN GŁÓWNY =============== */
function HomeScreen({ navigation }) {
  const tests = [
    { id: 1, title: 'Test #1', route: 'Test1' },
    { id: 2, title: 'Test #2', route: 'Test2' },
    { id: 3, title: 'Test #3', route: 'Test3' },
  ];

  return (
    <View style={[styles.container, { paddingTop: TOP_INSET }]}>
      <AppHeader title="Home Page" navigation={navigation} />

      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        {tests.map((test) => (
          <TouchableOpacity
            key={test.id}
            style={styles.card}
            onPress={() => navigation.navigate(test.route)}
          >
            <Text style={styles.cardTitle} numberOfLines={1}>
              {test.title}
            </Text>

            <Text style={styles.cardTags} numberOfLines={1}>
              #Tag1   #Tag2
            </Text>

            <Text style={styles.cardText} numberOfLines={2}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis vulputate
              commodo, metus vitae pharetra…
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.footerBar}>
        <TouchableOpacity
          style={[styles.footerInner, { paddingBottom: 10 + BOTTOM_INSET }]}
          onPress={() => navigation.navigate('Results')}
        >
          <Text style={styles.footerText} numberOfLines={1}>
            Get to know your ranking result
          </Text>
          <Text style={styles.footerButtonText}>Check!</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* =============== EKRAN TESTU =============== */
function TestScreen({ route, navigation }) {
  const title = route?.params?.title || 'Test';

  return (
    <View style={[styles.container, { paddingTop: TOP_INSET }]}>
      <AppHeader title={title} navigation={navigation} />

      <ScrollView style={styles.screen} contentContainerStyle={styles.testScroll}>
        <View style={styles.testInfoRow}>
          <Text style={styles.testInfoText}>Question 3 of 10</Text>
          <Text style={styles.testInfoText}>Time: 28 sec</Text>
        </View>

        <View style={styles.progressBarOuter}>
          <View style={[styles.progressBarInner, { width: '30%' }]} />
        </View>

        <Text style={styles.questionText} numberOfLines={2}>
          This is some example of a long question to fill the content?
        </Text>

        <Text style={styles.questionDescription} numberOfLines={3}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis vulputate
          commodo, metus vitae pharetra…
        </Text>

        <View style={styles.answersContainer}>
          {['Answer A', 'Answer B', 'Answer C', 'Answer D'].map((ans) => (
            <TouchableOpacity key={ans} style={styles.answerButton}>
              <Text style={styles.answerText}>{ans}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

/* =============== EKRAN WYNIKÓW =============== */
function ResultsScreen({ navigation }) {
   const results = [
    { nick: 'Marek', points: '18/20', type: 'test1', date: '18-11-2025' },
    { nick: 'Ola', points: '15/20', type: 'test3', date: '22-11-2025' },
    { nick: 'Kuba', points: '13/20', type: 'test2', date: '11-12-2025' },
    { nick: 'Asia', points: '3/20', type: 'test1', date: '15-12-2025' },
  ];

  return (
    <View style={[styles.container, { paddingTop: TOP_INSET }]}>
      <AppHeader title="Results" navigation={navigation} />

      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <View style={styles.table}>
          <View style={[styles.tableRow, styles.tableHeaderRow]}>
            <Text style={[styles.tableCell, styles.tableHeaderCell]} numberOfLines={1}>
              Nick
            </Text>
            <Text style={[styles.tableCell, styles.tableHeaderCell]} numberOfLines={1}>
              Point
            </Text>
            <Text style={[styles.tableCell, styles.tableHeaderCell]} numberOfLines={1}>
              Type
            </Text>
            <Text style={[styles.tableCell, styles.tableHeaderCell]} numberOfLines={1}>
              Date
            </Text>
          </View>

          {results.map((row, index) => (
            <View key={index} style={styles.tableRow}>
              <Text style={styles.tableCell} numberOfLines={1}>
                {row.nick}
              </Text>
              <Text style={styles.tableCell} numberOfLines={1}>
                {row.points}
              </Text>
              <Text style={styles.tableCell} numberOfLines={1}>
                {row.type}
              </Text>
              <Text style={styles.tableCell} numberOfLines={1}>
                {row.date}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

/* =============== CUSTOM DRAWER =============== */
function CustomDrawerContent(props) {
  const { navigation } = props;

  const go = (route) => {
    navigation.navigate(route);
    navigation.closeDrawer();
  };

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1, padding: 0 }}>
      <View style={styles.drawerContainer}>
        <View style={[styles.drawerTop, { paddingTop: TOP_INSET + 18 }]}>
          <Text style={styles.drawerTitle}>Quiz App</Text>
          <View style={styles.drawerImagePlaceholder} />

          <TouchableOpacity style={styles.drawerButton} onPress={() => go('Home')}>
            <Text style={styles.drawerButtonText}>Home Page</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.drawerButton} onPress={() => go('Results')}>
            <Text style={styles.drawerButtonText}>Results</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.drawerBottom}>
          <TouchableOpacity style={styles.drawerButton} onPress={() => go('Test1')}>
            <Text style={styles.drawerButtonText}>Test title #1</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.drawerButton} onPress={() => go('Test2')}>
            <Text style={styles.drawerButtonText}>Test title #2</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.drawerButton} onPress={() => go('Test3')}>
            <Text style={styles.drawerButtonText}>Test title #3</Text>
          </TouchableOpacity>
        </View>
      </View>
    </DrawerContentScrollView>
  );
}

/* =============== NAWIGACJA =============== */
function MainApp() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Home"
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{ headerShown: false }}
      >
        <Drawer.Screen name="Home" component={HomeScreen} />
        <Drawer.Screen name="Results" component={ResultsScreen} />

        <Drawer.Screen
          name="Test1"
          component={TestScreen}
          initialParams={{ title: 'Test #1' }}
        />
        <Drawer.Screen
          name="Test2"
          component={TestScreen}
          initialParams={{ title: 'Test #2' }}
        />
        <Drawer.Screen
          name="Test3"
          component={TestScreen}
          initialParams={{ title: 'Test #3' }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

/* =============== APP (PIERWSZE URUCHOMIENIE) =============== */
export default function App() {
  const [isLoading, setIsLoading] = React.useState(true);
  const [showWelcome, setShowWelcome] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      try {
        const value = await AsyncStorage.getItem(WELCOME_KEY);
        setShowWelcome(value !== '1');
      } catch (e) {
        setShowWelcome(true);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const handleAccept = async () => {
    try {
      await AsyncStorage.setItem(WELCOME_KEY, '1');
    } finally {
      setShowWelcome(false);
    }
  };

  return (
    <SafeAreaProvider>
      {isLoading ? (
        <View
          style={[
            styles.container,
            {
              paddingTop: TOP_INSET,
              justifyContent: 'center',
              alignItems: 'center',
            },
          ]}
        >
          <ActivityIndicator size="large" />
          <Text style={{ marginTop: 8 }}>Ładowanie…</Text>
        </View>
      ) : showWelcome ? (
        <WelcomeScreen onAccept={handleAccept} />
      ) : (
        <MainApp />
      )}
    </SafeAreaProvider>
  );
}

/* =============== STYLE =============== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f6f6',
  },
  screen: {
    flex: 1,
  },

  /* --- Header --- */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    backgroundColor: '#fff',
  },
  menuButton: {
    width: 38,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  menuButtonText: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  headerRightSpacer: {
    width: 38,
  },

  /* --- Home content --- */
  content: {
    padding: 12,
    paddingBottom: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  cardTags: {
    fontSize: 12,
    color: '#0077cc',
    marginBottom: 4,
  },
  cardText: {
    fontSize: 12,
    color: '#555',
  },

  footerBar: {
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    backgroundColor: '#fff',
  },
  footerInner: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    marginBottom: 4,
  },
  footerButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
  },

  /* --- Welcome --- */
  welcomeHeader: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 8,
  },
  welcomeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  welcomeSubtitle: {
    marginTop: 6,
    color: '#555',
    fontSize: 12,
  },
  welcomeContent: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  welcomeText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#222',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 6,
  },
  welcomeFooterBar: {
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    paddingHorizontal: 14,
    paddingTop: 10,
    backgroundColor: '#fff',
  },
  welcomeButton: {
    backgroundColor: '#111',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  welcomeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
    textAlign: 'center',
  },

  /* --- Test --- */
  testInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  testInfoText: {
    fontSize: 12,
    color: '#222',
  },
  progressBarOuter: {
    height: 10,
    marginHorizontal: 14,
    borderRadius: 6,
    backgroundColor: '#ddd',
    overflow: 'hidden',
  },
  progressBarInner: {
    height: '100%',
    backgroundColor: '#f1c40f',
  },
  testScroll: {
    paddingTop: 12,
    paddingBottom: 10,
  },
  questionText: {
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 12,
    marginHorizontal: 14,
    marginBottom: 10,
  },
  questionDescription: {
    marginHorizontal: 14,
    fontSize: 12,
    textAlign: 'center',
    color: '#555',
    lineHeight: 18,
    marginBottom: 8,
  },
  answersContainer: {
    marginTop: 8,
    marginHorizontal: 14,
  },
  answerButton: {
    borderWidth: 1,
    borderColor: '#999',
    paddingVertical: 11,
    marginBottom: 10,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 6,
  },
  answerText: {
    fontSize: 13,
  },

  /* --- Results --- */
  table: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    borderRadius: 6,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
  },
  tableHeaderRow: {
    backgroundColor: '#e0e0e0',
  },
  tableCell: {
    flex: 1,
    padding: 8,
    borderRightWidth: 1,
    borderRightColor: '#ccc',
    fontSize: 12,
  },
  tableHeaderCell: {
    fontWeight: 'bold',
  },

  /* --- Drawer --- */
  drawerContainer: {
    flex: 1,
    backgroundColor: '#b3b3b3',
  },
  drawerTop: {
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#999',
    alignItems: 'center',
  },
  drawerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  drawerImagePlaceholder: {
    width: '100%',
    height: 120,
    backgroundColor: '#d8d8d8',
    marginBottom: 18,
    borderRadius: 6,
  },
  drawerBottom: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#999',
  },
  drawerButton: {
    backgroundColor: '#f5f5f5',
    paddingVertical: 11,
    marginBottom: 10,
    borderRadius: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#888',
    width: '100%',
  },
  drawerButtonText: {
    fontSize: 13,
  },
});
