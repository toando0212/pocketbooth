import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import ViewShot, { captureRef } from 'react-native-view-shot';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BoothConfig, FilterType, FrameConfig, PhotoData } from '../types';
import { FRAMES, LAYOUT_DETAILS, FILTER_STYLES } from '../constants';
import { Button } from './Button';


const SCREEN_WIDTH = Dimensions.get('window').width;

interface PhotoEditorProps {
  photos: PhotoData[];
  config: BoothConfig;
  onRetake: () => void;
  onSave: (uri: string) => void;
}

export const PhotoEditor: React.FC<PhotoEditorProps> = ({ photos, config, onRetake, onSave }) => {
  const viewShotRef = useRef<ViewShot>(null);
  const [selectedFrame, setSelectedFrame] = useState<FrameConfig>(FRAMES[0]);
  const [selectedFilter, setSelectedFilter] = useState<FilterType>(FilterType.NORMAL);
  const [caption, setCaption] = useState("PocketBooth Moment");

  const [saving, setSaving] = useState(false);

  const layoutInfo = LAYOUT_DETAILS[config.layout];



  const handleExport = async () => {
    if (viewShotRef.current) {
      setSaving(true);
      try {
        const uri = await captureRef(viewShotRef, {
          format: 'jpg',
          quality: 0.9,
          result: 'tmpfile'
        });
        onSave(uri);
      } catch (e) {
        console.error(e);
      } finally {
        setSaving(false);
      }
    }
  };

  // Layout sizing logic
  const FRAME_PADDING = 20;
  const frameWidth = SCREEN_WIDTH - 40; // Padding on screen
  const availableWidth = frameWidth - (FRAME_PADDING * 2);
  const gap = 10;

  // Calculate cell size
  const cols = layoutInfo.cols;
  const cellWidth = (availableWidth - (gap * (cols - 1))) / cols;
  const cellHeight = cellWidth / layoutInfo.aspectRatio;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onRetake}>
          <Text style={styles.retakeText}>← Retake</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit</Text>
        <TouchableOpacity
          onPress={handleExport}
          disabled={saving}
          style={styles.saveButton}
        >
          <Text style={styles.saveButtonText}>{saving ? '...' : 'Save'}</Text>
        </TouchableOpacity>
      </View>

      {/* Main Scroll Area */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* The Component we will Screenshot */}
        <ViewShot ref={viewShotRef} options={{ format: 'jpg', quality: 0.9 }}>
          <View style={[styles.photoFrame, { backgroundColor: selectedFrame.color }]}>

            <View style={[styles.grid, {
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: gap
            }]}>
              {photos.map((photo) => (
                <View
                  key={photo.id}
                  style={{
                    width: cellWidth,
                    height: cellHeight,
                    backgroundColor: '#ddd',
                    overflow: 'hidden'
                  }}
                >
                  {/* Base Image */}
                  <Image
                    source={{ uri: photo.uri }}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover"
                  />
                  {/* Filter Overlay */}
                  <View style={[
                    StyleSheet.absoluteFill,
                    {
                      backgroundColor: FILTER_STYLES[selectedFilter].tint,
                      opacity: FILTER_STYLES[selectedFilter].opacity
                    }
                  ]} />
                </View>
              ))}
            </View>

            {/* Caption Area */}
            <View style={styles.metadataContainer}>
              <Text style={[styles.captionText, { color: selectedFrame.textColor }]}>
                {caption}
              </Text>
              <View style={[styles.footerLine, { borderColor: selectedFrame.textColor, opacity: 0.3 }]} />
              <View style={styles.footerRow}>
                <Text style={[styles.dateText, { color: selectedFrame.textColor }]}>
                  {new Date().toLocaleDateString()}
                </Text>
                <Text style={[styles.brandText, { color: selectedFrame.textColor }]}>
                  POCKETBOOTH
                </Text>
              </View>
            </View>
          </View>
        </ViewShot>

        <View style={{ height: 180 }} />
      </ScrollView>

      {/* Bottom Editor Controls */}
      <View style={styles.controls}>

        {/* Filters */}
        <View style={styles.controlRow}>
          <Text style={styles.label}>Filter</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingHorizontal: 20 }}>
            {Object.values(FilterType).map((ft) => (
              <TouchableOpacity
                key={ft}
                onPress={() => setSelectedFilter(ft)}
                style={[
                  styles.filterBtn,
                  selectedFilter === ft && styles.activeFilter
                ]}
              >
                {/* Preview */}
                <View style={[StyleSheet.absoluteFill, {
                  backgroundColor: FILTER_STYLES[ft].tint,
                  opacity: FILTER_STYLES[ft].opacity + 0.2,
                  borderRadius: 8
                }]} />
                <Text style={styles.filterText}>{ft}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Frames */}
        <View style={styles.controlRow}>
          <Text style={styles.label}>Frame</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingHorizontal: 20 }}>
            {FRAMES.map((frame) => (
              <TouchableOpacity
                key={frame.name}
                onPress={() => setSelectedFrame(frame)}
                style={[
                  styles.frameBtn,
                  { backgroundColor: frame.color },
                  selectedFrame.name === frame.name && styles.activeFrame
                ]}
              />
            ))}
          </ScrollView>
        </View>

        <View style={{ paddingHorizontal: 20, marginTop: 10 }}>

        </View>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderColor: '#E5E7EB',
    zIndex: 10,
  },
  headerTitle: {
    fontFamily: 'SpaceGrotesk_700Bold',
    fontSize: 18,
    textTransform: 'uppercase',
  },
  retakeText: {
    color: '#EF4444',
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: 'black',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  saveButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  scrollContent: {
    paddingVertical: 30,
    alignItems: 'center',
  },
  photoFrame: {
    padding: 24,
    backgroundColor: 'white',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    width: Dimensions.get('window').width - 40,
  },
  grid: {
    width: '100%',
    justifyContent: 'center',
  },
  metadataContainer: {
    marginTop: 24,
    alignItems: 'center',
  },
  captionText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 12,
  },
  footerLine: {
    width: '100%',
    borderTopWidth: 1,
    marginBottom: 8,
  },
  footerRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateText: {
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
    opacity: 0.7,
    textTransform: 'uppercase',
  },
  brandText: {
    fontSize: 10,
    fontFamily: 'SpaceGrotesk_700Bold',
    textTransform: 'uppercase',
  },
  controls: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: 'white',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingVertical: 20,
    borderTopWidth: 2,
    borderColor: 'black',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 20,
  },
  controlRow: {
    marginBottom: 16,
  },
  label: {
    paddingHorizontal: 20,
    marginBottom: 8,
    fontSize: 12,
    fontWeight: 'bold',
    color: '#9CA3AF',
    textTransform: 'uppercase',
  },
  filterBtn: {
    width: 60,
    height: 60,
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activeFilter: {
    borderColor: 'black',
  },
  filterText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  frameBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  activeFrame: {
    borderWidth: 2,
    borderColor: 'black',
    transform: [{ scale: 1.1 }],
  }
});
