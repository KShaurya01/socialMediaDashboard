import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useCreatePostMutation } from '../../store/apiSlice';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { CreatePostForm } from '../../types';
import { theme } from '../../constants/theme';

const createPostSchema = yup.object({
  title: yup
    .string()
    .min(5, 'Title must be at least 5 characters')
    .max(100, 'Title must be less than 100 characters')
    .required('Title is required'),
  body: yup
    .string()
    .min(10, 'Content must be at least 10 characters')
    .max(1000, 'Content must be less than 1000 characters')
    .required('Content is required'),
});

type CreatePostFormData = {
  title: string;
  body: string;
};

const STEPS = {
  BASIC_INFO: 0,
  CONTENT: 1,
  TAGS: 2,
  PREVIEW: 3,
};

export const CreatePostScreen: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(STEPS.BASIC_INFO);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [imageUrl, setImageUrl] = useState<string>('');

  const user = useSelector((state: RootState) => state.auth.user);
  const [createPost, { isLoading }] = useCreatePostMutation();

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isValid },
    reset,
  } = useForm<CreatePostFormData>({
    resolver: yupResolver(createPostSchema),
    defaultValues: {
      title: '',
      body: '',
    },
    mode: 'onChange',
  });

  const watchedValues = watch();

  // Check if current step is valid
  const isCurrentStepValid = () => {
    switch (currentStep) {
      case STEPS.BASIC_INFO:
        return watchedValues.title && watchedValues.title.trim().length >= 5;
      case STEPS.CONTENT:
        return watchedValues.body && watchedValues.body.trim().length >= 10;
      case STEPS.TAGS:
        return true; // Tags are optional
      case STEPS.PREVIEW:
        return isValid;
      default:
        return false;
    }
  };

  const availableTags = [
    'technology', 'programming', 'react', 'javascript', 'typescript',
    'mobile', 'design', 'ui', 'ux', 'development', 'coding',
    'software', 'web', 'app', 'innovation', 'startup', 'business',
  ];

  const handleNext = () => {
    if (currentStep < STEPS.PREVIEW) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > STEPS.BASIC_INFO) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const handleImageUpload = () => {
    Alert.alert(
      'Image Upload',
      'Image upload functionality would be implemented here. For now, using a placeholder image.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Use Placeholder',
          onPress: () => setImageUrl('https://picsum.photos/400/300'),
        },
      ]
    );
  };

  const onSubmit = async (data: CreatePostFormData) => {
    try {
      const postData = {
        ...data,
        userId: user?.id || 1,
        tags: selectedTags,
        imageUrl,
        createdAt: new Date().toISOString(),
      };

      await createPost(postData).unwrap();
      Alert.alert('Success', 'Post created successfully!');
      reset();
      setSelectedTags([]);
      setImageUrl('');
      setCurrentStep(STEPS.BASIC_INFO);
    } catch (error) {
      Alert.alert('Error', 'Failed to create post. Please try again.');
    }
  };

  const renderStepIndicator = () => (
    <View style={styles.stepIndicator}>
      {Object.values(STEPS).map((step) => (
        <View
          key={step}
          style={[
            styles.stepDot,
            currentStep >= step && styles.stepDotActive,
          ]}
        />
      ))}
    </View>
  );

  const renderBasicInfo = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Basic Information</Text>
      <Text style={styles.stepDescription}>
        Start by giving your post a compelling title
      </Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Title</Text>
        <Controller
          control={control}
          name="title"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={[styles.input, errors.title && styles.inputError]}
              placeholder="Enter your post title"
              placeholderTextColor={theme.colors.textSecondary}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              maxLength={100}
            />
          )}
        />
        {errors.title && (
          <Text style={styles.errorText}>{errors.title.message}</Text>
        )}
      </View>
    </View>
  );

  const renderContent = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Post Content</Text>
      <Text style={styles.stepDescription}>
        Write engaging content for your audience
      </Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Content</Text>
        <Controller
          control={control}
          name="body"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={[styles.textArea, errors.body && styles.inputError]}
              placeholder="Write your post content here..."
              placeholderTextColor={theme.colors.textSecondary}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              multiline
              numberOfLines={8}
              textAlignVertical="top"
              maxLength={1000}
            />
          )}
        />
        {errors.body && (
          <Text style={styles.errorText}>{errors.body.message}</Text>
        )}
      </View>

      <TouchableOpacity style={styles.imageButton} onPress={handleImageUpload}>
        <Text style={styles.imageButtonText}>
          {imageUrl ? 'Change Image' : 'Add Image'}
        </Text>
      </TouchableOpacity>

      {imageUrl && (
        <View style={styles.imagePreview}>
          <Text style={styles.imagePreviewText}>Image will be added</Text>
        </View>
      )}
    </View>
  );

  const renderTags = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Add Tags</Text>
      <Text style={styles.stepDescription}>
        Select relevant tags to help people discover your post
      </Text>

      <ScrollView style={styles.tagsContainer}>
        <View style={styles.tagsGrid}>
          {availableTags.map((tag) => (
            <TouchableOpacity
              key={tag}
              style={[
                styles.tag,
                selectedTags.includes(tag) && styles.tagSelected,
              ]}
              onPress={() => handleTagToggle(tag)}
            >
              <Text
                style={[
                  styles.tagText,
                  selectedTags.includes(tag) && styles.tagTextSelected,
                ]}
              >
                #{tag}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );

  const renderPreview = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Preview</Text>
      <Text style={styles.stepDescription}>
        Review your post before publishing
      </Text>

      <View style={styles.previewCard}>
        <Text style={styles.previewTitle}>{watchedValues.title}</Text>
        <Text style={styles.previewBody}>{watchedValues.body}</Text>

        {selectedTags.length > 0 && (
          <View style={styles.previewTags}>
            {selectedTags.map((tag, index) => (
              <View key={index} style={styles.previewTag}>
                <Text style={styles.previewTagText}>#{tag}</Text>
              </View>
            ))}
          </View>
        )}

        {imageUrl && (
          <View style={styles.previewImage}>
            <Text style={styles.previewImageText}>Image will be included</Text>
          </View>
        )}
      </View>
    </View>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case STEPS.BASIC_INFO:
        return renderBasicInfo();
      case STEPS.CONTENT:
        return renderContent();
      case STEPS.TAGS:
        return renderTags();
      case STEPS.PREVIEW:
        return renderPreview();
      default:
        return renderBasicInfo();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Create Post</Text>
          {renderStepIndicator()}
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {renderStepContent()}
        </ScrollView>

        <View style={styles.footer}>
          {currentStep > STEPS.BASIC_INFO && (
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Text style={styles.backButtonText}>Back</Text>
            </TouchableOpacity>
          )}

          {currentStep < STEPS.PREVIEW ? (
            <TouchableOpacity
              style={[styles.nextButton, !isCurrentStepValid() && styles.buttonDisabled]}
              onPress={handleNext}
              disabled={!isCurrentStepValid()}
            >
              <Text style={styles.nextButtonText}>Next</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.submitButton, isLoading && styles.buttonDisabled]}
              onPress={handleSubmit(onSubmit)}
              disabled={isLoading}
            >
              <Text style={styles.submitButtonText}>
                {isLoading ? 'Publishing...' : 'Publish Post'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: theme.colors.border,
    marginHorizontal: 4,
  },
  stepDotActive: {
    backgroundColor: theme.colors.primary,
  },
  content: {
    flex: 1,
    padding: theme.spacing.lg,
  },
  stepContainer: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  stepDescription: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.lg,
  },
  inputContainer: {
    marginBottom: theme.spacing.lg,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    fontSize: 16,
    color: theme.colors.text,
    backgroundColor: theme.colors.surface,
  },
  textArea: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    fontSize: 16,
    color: theme.colors.text,
    backgroundColor: theme.colors.surface,
    minHeight: 120,
  },
  inputError: {
    borderColor: theme.colors.error,
  },
  errorText: {
    color: theme.colors.error,
    fontSize: 14,
    marginTop: theme.spacing.xs,
  },
  imageButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  imageButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  imagePreview: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
  },
  imagePreviewText: {
    color: theme.colors.textSecondary,
    fontSize: 14,
  },
  tagsContainer: {
    maxHeight: 300,
  },
  tagsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  tagSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  tagText: {
    fontSize: 14,
    color: theme.colors.text,
  },
  tagTextSelected: {
    color: 'white',
  },
  previewCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  previewBody: {
    fontSize: 16,
    color: theme.colors.text,
    lineHeight: 24,
    marginBottom: theme.spacing.md,
  },
  previewTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: theme.spacing.md,
  },
  previewTag: {
    backgroundColor: theme.colors.primary + '20',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.xs,
  },
  previewTagText: {
    fontSize: 12,
    color: theme.colors.primary,
    fontWeight: '500',
  },
  previewImage: {
    backgroundColor: theme.colors.border,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
  },
  previewImageText: {
    color: theme.colors.textSecondary,
    fontSize: 14,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: theme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  backButton: {
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    minWidth: 100,
    alignItems: 'center',
  },
  backButtonText: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  nextButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    minWidth: 100,
    alignItems: 'center',
  },
  nextButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: theme.colors.success,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    minWidth: 150,
    alignItems: 'center',
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});
