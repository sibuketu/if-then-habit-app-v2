import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const isMobile = screenWidth < 768;

interface SidebarNavigationProps {
  activeModule: 'speedrun' | 'diary' | 'results';
  onModuleChange: (module: 'speedrun' | 'diary' | 'results') => void;
}

interface NavigationItem {
  id: 'speedrun' | 'diary' | 'results';
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

const navigationItems: NavigationItem[] = [
  {
    id: 'speedrun',
    title: '習慣スピードラン',
    icon: 'flash',
    color: '#00ffff',
  },
  {
    id: 'diary',
    title: '日記',
    icon: 'book',
    color: '#00ff88',
  },
  {
    id: 'results',
    title: 'リザルト',
    icon: 'bar-chart',
    color: '#ff6b6b',
  },
];

export const SidebarNavigation: React.FC<SidebarNavigationProps> = ({
  activeModule,
  onModuleChange,
}) => {
  const [isExpanded, setIsExpanded] = useState(!isMobile); // モバイルではデフォルトで折りたたみ
  const [sidebarWidth] = useState(new Animated.Value(isMobile ? 0 : 80)); // モバイルでは完全に隠す
  const [textOpacity] = useState(new Animated.Value(isMobile ? 0 : 0));
  const [overlayAnim] = useState(new Animated.Value(0));

  const toggleSidebar = () => {
    const toValue = isExpanded ? (isMobile ? 0 : 80) : (isMobile ? screenWidth * 0.8 : 250);
    const textOpacityValue = isExpanded ? 0 : 1;
    const overlayValue = isExpanded ? 0 : (isMobile ? 1 : 0);

    Animated.parallel([
      Animated.timing(sidebarWidth, {
        toValue,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(textOpacity, {
        toValue: textOpacityValue,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(overlayAnim, {
        toValue: overlayValue,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start();

    setIsExpanded(!isExpanded);
  };

  const handleModuleChange = (moduleId: 'speedrun' | 'diary' | 'results') => {
    onModuleChange(moduleId);
    // モバイルではサイドバーを自動で閉じる
    if (isMobile && isExpanded) {
      toggleSidebar();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* モバイル用ハンバーガーメニューボタン */}
      {isMobile && !isExpanded && (
        <TouchableOpacity
          style={styles.hamburgerButton}
          onPress={toggleSidebar}
          activeOpacity={0.7}
        >
          <Ionicons name="menu" size={24} color="#00ffff" />
        </TouchableOpacity>
      )}

      {/* オーバーレイ（モバイル用） */}
      {isMobile && isExpanded && (
        <Animated.View
          style={[
            styles.overlay,
            {
              opacity: overlayAnim,
            },
          ]}
        >
          <TouchableOpacity
            style={styles.overlayTouchable}
            onPress={toggleSidebar}
            activeOpacity={1}
          />
        </Animated.View>
      )}

      <Animated.View style={[styles.sidebar, { width: sidebarWidth }]}>
        {/* ヘッダー */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.toggleButton}
            onPress={toggleSidebar}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isExpanded ? 'chevron-back' : 'menu'}
              size={24}
              color="#ffffff"
            />
          </TouchableOpacity>
          
          <Animated.Text
            style={[
              styles.headerTitle,
              { opacity: textOpacity }
            ]}
          >
            習慣トラッカー
          </Animated.Text>
        </View>

        {/* ナビゲーションアイテム */}
        <View style={styles.navigationContainer}>
          {navigationItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.navItem,
                activeModule === item.id && styles.activeNavItem,
              ]}
              onPress={() => handleModuleChange(item.id)}
              activeOpacity={0.7}
            >
              <View style={styles.navItemContent}>
                <View
                  style={[
                    styles.iconContainer,
                    activeModule === item.id && {
                      backgroundColor: item.color + '20',
                    },
                  ]}
                >
                  <Ionicons
                    name={item.icon}
                    size={24}
                    color={activeModule === item.id ? item.color : '#ffffff'}
                  />
                </View>
                
                <Animated.Text
                  style={[
                    styles.navItemText,
                    {
                      opacity: textOpacity,
                      color: activeModule === item.id ? item.color : '#ffffff',
                    },
                  ]}
                >
                  {item.title}
                </Animated.Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* 設定ボタン */}
        <View style={styles.settingsContainer}>
          <TouchableOpacity
            style={styles.settingsButton}
            activeOpacity={0.7}
          >
            <View style={styles.settingsIconContainer}>
              <Ionicons
                name="settings"
                size={28}
                color="#ffffff"
              />
            </View>
            
            <Animated.Text
              style={[
                styles.settingsText,
                { opacity: textOpacity }
              ]}
            >
              設定
            </Animated.Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    zIndex: 1000,
    width: 80, // 固定幅を設定
  },
  sidebar: {
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
    borderRightWidth: 2,
    borderRightColor: '#00ffff',
    shadowColor: '#00ffff',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
    ...(isMobile && {
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
    }),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 255, 255, 0.2)',
  },
  toggleButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(0, 255, 255, 0.1)',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginLeft: 12,
  },
  navigationContainer: {
    flex: 1,
    paddingTop: 20,
  },
  navItem: {
    marginHorizontal: 8,
    marginVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  activeNavItem: {
    backgroundColor: 'rgba(0, 255, 255, 0.1)',
  },
  navItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  navItemText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 16,
  },
  settingsContainer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 255, 255, 0.2)',
  },
  settingsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 107, 107, 0.2)',
    borderWidth: 2,
    borderColor: '#ff6b6b',
  },
  settingsIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 107, 107, 0.3)',
  },
  settingsText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff6b6b',
    marginLeft: 16,
  },
  // モバイル最適化のスタイル
  hamburgerButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 1000,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderWidth: 2,
    borderColor: '#00ffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 998,
  },
  overlayTouchable: {
    flex: 1,
  },
});
