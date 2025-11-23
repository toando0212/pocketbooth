import React, { useRef, useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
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
  // Calculate exact width needed for grid, rounding down to prevent sub-pixel wrapping
  const cellWidth = cols === 2
    ? Math.floor((availableWidth - gap) / 2)
    : availableWidth;
  const cellHeight = cellWidth / layoutInfo.aspectRatio;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F3F4F6' }}>
      {/* Header */}
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderColor: '#E5E7EB',
        zIndex: 10
      }}>
        <TouchableOpacity onPress={onRetake}>
          <Text style={{ color: '#EF4444', fontWeight: '600' }}>← Retake</Text>
        </TouchableOpacity>
        <Text style={{
          fontFamily: 'SpaceGrotesk_700Bold',
          fontSize: 18,
          textTransform: 'uppercase'
        }}>Edit</Text>
        <TouchableOpacity
          onPress={handleExport}
          disabled={saving}
          style={{
            backgroundColor: 'black',
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 8
          }}
        >
          <Text style={{
            color: 'white',
            fontWeight: 'bold',
            fontSize: 12
          }}>{saving ? '...' : 'Save'}</Text>
        </TouchableOpacity>
      </View>

      {/* Main Scroll Area */}
      <ScrollView
        contentContainerStyle={{
          paddingVertical: 30,
          alignItems: 'center'
        }}
        showsVerticalScrollIndicator={false}
      >

        {/* The Component we will Screenshot */}
        <ViewShot ref={viewShotRef} options={{ format: 'jpg', quality: 0.9 }}>
          <View style={{
            padding: 24,
            backgroundColor: selectedFrame.color,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 12,
            elevation: 5,
            width: Dimensions.get('window').width - 40
          }}>

            <View style={{
              width: '100%',
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: layoutInfo.cols === 2 ? 'space-between' : 'flex-start',
              rowGap: gap,
              columnGap: layoutInfo.cols === 2 ? 0 : 0
            }}>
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
                  <View style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: FILTER_STYLES[selectedFilter].tint,
                    opacity: FILTER_STYLES[selectedFilter].opacity
                  }} />
                </View>
              ))}
            </View>

            {/* Caption Area */}
            <View style={{
              marginTop: 24,
              alignItems: 'center'
            }}>
              <Text style={{
                fontFamily: 'Inter_600SemiBold',
                fontSize: 20,
                textAlign: 'center',
                marginBottom: 12,
                color: selectedFrame.textColor
              }}>
                {caption}
              </Text>
              <View style={{
                width: '100%',
                borderTopWidth: 1,
                marginBottom: 8,
                borderColor: selectedFrame.textColor,
                opacity: 0.3
              }} />
              <View style={{
                width: '100%',
                flexDirection: 'row',
                justifyContent: 'space-between'
              }}>
                <Text style={{
                  fontSize: 10,
                  fontFamily: 'Inter_400Regular',
                  opacity: 0.7,
                  textTransform: 'uppercase',
                  color: selectedFrame.textColor
                }}>
                  {new Date().toLocaleDateString()}
                </Text>
                <Text style={{
                  fontSize: 10,
                  fontFamily: 'SpaceGrotesk_700Bold',
                  textTransform: 'uppercase',
                  color: selectedFrame.textColor
                }}>
                  POCKETBOOTH
                </Text>
              </View>
            </View>
          </View>
        </ViewShot>

        <View style={{ height: 180 }} />
      </ScrollView>

      {/* Bottom Editor Controls */}
      <View style={{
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
        elevation: 20
      }}>

        {/* Filters */}
        <View style={{ marginBottom: 16 }}>
          <Text style={{
            paddingHorizontal: 20,
            marginBottom: 8,
            fontSize: 12,
            fontWeight: 'bold',
            color: '#9CA3AF',
            textTransform: 'uppercase'
          }}>Filter</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingHorizontal: 20 }}>
            {Object.values(FilterType).map((ft) => (
              <TouchableOpacity
                key={ft}
                onPress={() => setSelectedFilter(ft)}
                style={{
                  width: 60,
                  height: 60,
                  backgroundColor: '#E5E7EB',
                  borderRadius: 12,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderWidth: 2,
                  borderColor: selectedFilter === ft ? 'black' : 'transparent'
                }}
              >
                {/* Preview */}
                <View style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: FILTER_STYLES[ft].tint,
                  opacity: FILTER_STYLES[ft].opacity + 0.2,
                  borderRadius: 8
                }} />
                <Text style={{
                  fontSize: 10,
                  fontWeight: 'bold'
                }}>{ft}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Frames */}
        <View style={{ marginBottom: 16 }}>
          <Text style={{
            paddingHorizontal: 20,
            marginBottom: 8,
            fontSize: 12,
            fontWeight: 'bold',
            color: '#9CA3AF',
            textTransform: 'uppercase'
          }}>Frame</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingHorizontal: 20 }}>
            {FRAMES.map((frame) => (
              <TouchableOpacity
                key={frame.name}
                onPress={() => setSelectedFrame(frame)}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  borderWidth: selectedFrame.name === frame.name ? 2 : 1,
                  borderColor: selectedFrame.name === frame.name ? 'black' : '#E5E7EB',
                  backgroundColor: frame.color,
                  transform: selectedFrame.name === frame.name ? [{ scale: 1.1 }] : [{ scale: 1 }]
                }}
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
