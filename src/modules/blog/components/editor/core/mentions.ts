import { ReactRenderer } from '@tiptap/react';
import tippy from 'tippy.js';
import { MentionList } from './MentionList';

export const mentionSuggestion = {
  char: '@',
  command: ({ editor, range, props }: any) => {
    editor
      .chain()
      .focus()
      .insertContentAt(range, [
        {
          type: 'mention',
          attrs: props,
        },
        {
          type: 'text',
          text: ' ',
        },
      ])
      .run();
  },
  items: ({ query }: { query: string }) => {
    return [
      'Vaibhav Sharma',
      'Antigravity AI',
      'Product Team',
      'Design Studio',
      'Engineering',
      'Marketing',
      'Customer Success',
    ].filter(item => item.toLowerCase().startsWith(query.toLowerCase())).slice(0, 5);
  },

  render: () => {
    let component: any;
    let popup: any;

    return {
      onStart: (props: any) => {
        component = new ReactRenderer(MentionList, {
          props,
          editor: props.editor,
        });

        if (!props.clientRect) {
          return;
        }

        popup = tippy('body', {
          getReferenceClientRect: props.clientRect,
          appendTo: () => document.body,
          content: component.element,
          showOnCreate: true,
          interactive: true,
          trigger: 'manual',
          placement: 'bottom-start',
        });
      },

      onUpdate(props: any) {
        component.updateProps(props);

        if (!props.clientRect || !popup) {
          return;
        }

        popup[0].setProps({
          getReferenceClientRect: props.clientRect,
        });
      },

      onKeyDown(props: any) {
        if (props.event.key === 'Escape') {
          popup?.[0]?.hide();
          return true;
        }

        return component.ref?.onKeyDown(props);
      },

      onExit() {
        if (popup) {
          popup[0].destroy();
        }
        component.destroy();
      },
    };
  },
};

export const emojiSuggestion = {
  char: ':',
  command: ({ editor, range, props }: any) => {
    editor
      .chain()
      .focus()
      .insertContentAt(range, props)
      .run();
  },
  items: ({ query }: { query: string }) => {
    return [
      // Smileys & Emotion
      { name: 'grinning', emoji: '😀', category: 'Smileys' }, { name: 'smiley', emoji: '😃', category: 'Smileys' }, { name: 'smile', emoji: '😄', category: 'Smileys' }, { name: 'grin', emoji: '😁', category: 'Smileys' },
      { name: 'laughing', emoji: '😆', category: 'Smileys' }, { name: 'sweat_smile', emoji: '😅', category: 'Smileys' }, { name: 'rofl', emoji: '🤣', category: 'Smileys' }, { name: 'joy', emoji: '😂', category: 'Smileys' },
      { name: 'slightly_smiling', emoji: '🙂', category: 'Smileys' }, { name: 'upside_down', emoji: '🙃', category: 'Smileys' }, { name: 'wink', emoji: '😉', category: 'Smileys' }, { name: 'blush', emoji: '😊', category: 'Smileys' },
      { name: 'innocent', emoji: '😇', category: 'Smileys' }, { name: 'heart_eyes', emoji: '😍', category: 'Smileys' }, { name: 'star_eyes', emoji: '🤩', category: 'Smileys' }, { name: 'kissing_heart', emoji: '😘', category: 'Smileys' },
      { name: 'kissing', emoji: '😗', category: 'Smileys' }, { name: 'relaxed', emoji: '☺️', category: 'Smileys' }, { name: 'kissing_closed_eyes', emoji: '😚', category: 'Smileys' }, { name: 'kissing_smiling_eyes', emoji: '😙', category: 'Smileys' },
      { name: 'smiling_face_with_tear', emoji: '🥲', category: 'Smileys' }, { name: 'yum', emoji: '😋', category: 'Smileys' }, { name: 'stuck_out_tongue', emoji: '😛', category: 'Smileys' }, { name: 'stuck_out_tongue_winking_eye', emoji: '😜', category: 'Smileys' },
      { name: 'zany', emoji: '🤪', category: 'Smileys' }, { name: 'stuck_out_tongue_closed_eyes', emoji: '😝', category: 'Smileys' }, { name: 'money_mouth', emoji: '🤑', category: 'Smileys' }, { name: 'hugging', emoji: '🤗', category: 'Smileys' },
      { name: 'shushing', emoji: '🤫', category: 'Smileys' }, { name: 'thinking', emoji: '🤔', category: 'Smileys' }, { name: 'zipper_mouth', emoji: '🤐', category: 'Smileys' }, { name: 'raised_eyebrow', emoji: '🤨', category: 'Smileys' },
      { name: 'neutral_face', emoji: '😐', category: 'Smileys' }, { name: 'expressionless', emoji: '😑', category: 'Smileys' }, { name: 'no_mouth', emoji: '😶', category: 'Smileys' }, { name: 'smirk', emoji: '😏', category: 'Smileys' },
      { name: 'unamused', emoji: '😒', category: 'Smileys' }, { name: 'roll_eyes', emoji: '🙄', category: 'Smileys' }, { name: 'grimacing', emoji: '😬', category: 'Smileys' }, { name: 'lying_face', emoji: '🤥', category: 'Smileys' },
      { name: 'relieved', emoji: '😌', category: 'Smileys' }, { name: 'pensive', emoji: '😔', category: 'Smileys' }, { name: 'sleepy', emoji: '😪', category: 'Smileys' }, { name: 'drooling', emoji: '🤤', category: 'Smileys' },
      { name: 'sleeping', emoji: '😴', category: 'Smileys' }, { name: 'mask', emoji: '😷', category: 'Smileys' }, { name: 'thermometer', emoji: '🤒', category: 'Smileys' }, { name: 'bandage', emoji: '🤕', category: 'Smileys' },
      { name: 'nauseated', emoji: '🤢', category: 'Smileys' }, { name: 'vomiting', emoji: '🤮', category: 'Smileys' }, { name: 'sneezing', emoji: '🤧', category: 'Smileys' }, { name: 'hot', emoji: '🥵', category: 'Smileys' },
      { name: 'cold', emoji: '🥶', category: 'Smileys' }, { name: 'dizzy', emoji: '🥴', category: 'Smileys' }, { name: 'exploding_head', emoji: '🤯', category: 'Smileys' }, { name: 'cowboy', emoji: '🤠', category: 'Smileys' },
      { name: 'partying', emoji: '🥳', category: 'Smileys' }, { name: 'sunglasses', emoji: '😎', category: 'Smileys' }, { name: 'nerd', emoji: '🤓', category: 'Smileys' }, { name: 'monocle', emoji: '🧐', category: 'Smileys' },
      { name: 'confused', emoji: '😕', category: 'Smileys' }, { name: 'worried', emoji: '😟', category: 'Smileys' }, { name: 'frowning', emoji: '🙁', category: 'Smileys' }, { name: 'open_mouth', emoji: '😮', category: 'Smileys' },
      { name: 'hushed', emoji: '😯', category: 'Smileys' }, { name: 'astonished', emoji: '😲', category: 'Smileys' }, { name: 'flushed', emoji: '😳', category: 'Smileys' }, { name: 'pleading', emoji: '🥺', category: 'Smileys' },
      { name: 'frowning_with_open_mouth', emoji: '😦', category: 'Smileys' }, { name: 'anguished', emoji: '😧', category: 'Smileys' }, { name: 'fearful', emoji: '😨', category: 'Smileys' }, { name: 'cold_sweat', emoji: '😰', category: 'Smileys' },
      { name: 'disappointed_relieved', emoji: '😥', category: 'Smileys' }, { name: 'cry', emoji: '😢', category: 'Smileys' }, { name: 'sob', emoji: '😭', category: 'Smileys' }, { name: 'scream', emoji: '😱', category: 'Smileys' },
      { name: 'confounded', emoji: '😖', category: 'Smileys' }, { name: 'persevere', emoji: '😣', category: 'Smileys' }, { name: 'disappointed', emoji: '😞', category: 'Smileys' }, { name: 'sweat', emoji: '😓', category: 'Smileys' },
      { name: 'weary', emoji: '😩', category: 'Smileys' }, { name: 'tired_face', emoji: '😫', category: 'Smileys' }, { name: 'yawning', emoji: '🥱', category: 'Smileys' }, { name: 'triumph', emoji: '😤', category: 'Smileys' },
      { name: 'angry', emoji: '😠', category: 'Smileys' }, { name: 'pouting', emoji: '😡', category: 'Smileys' }, { name: 'cursing', emoji: '🤬', category: 'Smileys' }, { name: 'evil_smile', emoji: '😈', category: 'Smileys' },
      { name: 'imp', emoji: '👿', category: 'Smileys' }, { name: 'skull', emoji: '💀', category: 'Smileys' }, { name: 'skull_and_crossbones', emoji: '☠️', category: 'Smileys' }, { name: 'poop', emoji: '💩', category: 'Smileys' },
      { name: 'clown', emoji: '🤡', category: 'Smileys' }, { name: 'ogre', emoji: '👹', category: 'Smileys' }, { name: 'goblin', emoji: '👺', category: 'Smileys' }, { name: 'ghost', emoji: '👻', category: 'Smileys' },
      { name: 'alien', emoji: '👽', category: 'Smileys' }, { name: 'space_invader', emoji: '👾', category: 'Smileys' }, { name: 'robot', emoji: '🤖', category: 'Smileys' }, { name: 'heart', emoji: '❤️', category: 'Smileys' },
      { name: 'broken_heart', emoji: '💔', category: 'Smileys' }, { name: 'heart_pulse', emoji: '💗', category: 'Smileys' }, { name: 'heart_sparkles', emoji: '💖', category: 'Smileys' },

      // People & Body
      { name: 'wave', emoji: '👋', category: 'People' }, { name: 'raised_back_of_hand', emoji: '🤚', category: 'People' }, { name: 'fist', emoji: '✊', category: 'People' }, { name: 'v', emoji: '✌️', category: 'People' },
      { name: 'love_you_gesture', emoji: '🤟', category: 'People' }, { name: 'metal', emoji: '🤘', category: 'People' }, { name: 'ok_hand', emoji: '👌', category: 'People' }, { name: 'thumbs_up', emoji: '👍', category: 'People' },
      { name: 'thumbs_down', emoji: '👎', category: 'People' }, { name: 'clap', emoji: '👏', category: 'People' }, { name: 'raised_hands', emoji: '🙌', category: 'People' }, { name: 'pray', emoji: '🙏', category: 'People' },
      { name: 'handshake', emoji: '🤝', category: 'People' }, { name: 'muscle', emoji: '💪', category: 'People' }, { name: 'brain', emoji: '🧠', category: 'People' }, { name: 'eyes', emoji: '👀', category: 'People' },
      { name: 'ear', emoji: '👂', category: 'People' }, { name: 'nose', emoji: '👃', category: 'People' }, { name: 'tongue', emoji: '👅', category: 'People' }, { name: 'mouth', emoji: '👄', category: 'People' },
      { name: 'running_man', emoji: '🏃‍♂️', category: 'People' }, { name: 'walking_man', emoji: '🚶‍♂️', category: 'People' }, { name: 'dancing_woman', emoji: '💃', category: 'People' }, { name: 'couple', emoji: '👫', category: 'People' },

      // Animals & Nature
      { name: 'monkey_face', emoji: '🐵', category: 'Nature' }, { name: 'monkey', emoji: '🐒', category: 'Nature' }, { name: 'gorilla', emoji: '🦍', category: 'Nature' }, { name: 'dog', emoji: '🐶', category: 'Nature' },
      { name: 'cat', emoji: '🐱', category: 'Nature' }, { name: 'lion', emoji: '🦁', category: 'Nature' }, { name: 'tiger', emoji: '🐯', category: 'Nature' }, { name: 'horse', emoji: '🐴', category: 'Nature' },
      { name: 'unicorn', emoji: '🦄', category: 'Nature' }, { name: 'cow', emoji: '🐮', category: 'Nature' }, { name: 'pig', emoji: '🐷', category: 'Nature' }, { name: 'sheep', emoji: '🐑', category: 'Nature' },
      { name: 'camel', emoji: '🐪', category: 'Nature' }, { name: 'giraffe', emoji: '🦒', category: 'Nature' }, { name: 'elephant', emoji: '🐘', category: 'Nature' }, { name: 'mouse', emoji: '🐭', category: 'Nature' },
      { name: 'rabbit', emoji: '🐰', category: 'Nature' }, { name: 'bear', emoji: '🐻', category: 'Nature' }, { name: 'panda', emoji: '🐼', category: 'Nature' }, { name: 'koala', emoji: '🐨', category: 'Nature' },
      { name: 'chicken', emoji: '🐔', category: 'Nature' }, { name: 'penguin', emoji: '🐧', category: 'Nature' }, { name: 'frog', emoji: '🐸', category: 'Nature' }, { name: 'turtle', emoji: '🐢', category: 'Nature' },
      { name: 'snake', emoji: '🐍', category: 'Nature' }, { name: 'dragon', emoji: '🐉', category: 'Nature' }, { name: 'whale', emoji: '🐳', category: 'Nature' }, { name: 'dolphin', emoji: '🐬', category: 'Nature' },
      { name: 'fish', emoji: '🐟', category: 'Nature' }, { name: 'octopus', emoji: '🐙', category: 'Nature' }, { name: 'bee', emoji: '🐝', category: 'Nature' }, { name: 'butterfly', emoji: '🦋', category: 'Nature' },
      { name: 'spider', emoji: '🕷️', category: 'Nature' }, { name: 'scorpion', emoji: '🦂', category: 'Nature' }, { name: 'microbe', emoji: '🦠', category: 'Nature' }, { name: 'herb', emoji: '🌿', category: 'Nature' },
      { name: 'shamrock', emoji: '☘️', category: 'Nature' }, { name: 'maple_leaf', emoji: '🍁', category: 'Nature' }, { name: 'mushroom', emoji: '🍄', category: 'Nature' }, { name: 'cactus', emoji: '🌵', category: 'Nature' },
      { name: 'palm_tree', emoji: '🌴', category: 'Nature' }, { name: 'evergreen_tree', emoji: '🌲', category: 'Nature' }, { name: 'flower', emoji: '🌸', category: 'Nature' }, { name: 'sunflower', emoji: '🌻', category: 'Nature' },
      { name: 'earth_americas', emoji: '🌎', category: 'Nature' }, { name: 'volcano', emoji: '🌋', category: 'Nature' }, { name: 'camping', emoji: '🏕️', category: 'Nature' }, { name: 'beach_with_umbrella', emoji: '🏖️', category: 'Nature' },
      { name: 'sun_behind_rain_cloud', emoji: '🌦️', category: 'Nature' }, { name: 'cloud_with_lightning', emoji: '🌩️', category: 'Nature' }, { name: 'snowflake', emoji: '❄️', category: 'Nature' }, { name: 'fire', emoji: '🔥', category: 'Nature' },

      // Food & Drink
      { name: 'apple', emoji: '🍎', category: 'Food' }, { name: 'green_apple', emoji: '🍏', category: 'Food' }, { name: 'pear', emoji: '🍐', category: 'Food' }, { name: 'orange', emoji: '🍊', category: 'Food' },
      { name: 'lemon', emoji: '🍋', category: 'Food' }, { name: 'banana', emoji: '🍌', category: 'Food' }, { name: 'watermelon', emoji: '🍉', category: 'Food' }, { name: 'grapes', emoji: '🍇', category: 'Food' },
      { name: 'strawberry', emoji: '🍓', category: 'Food' }, { name: 'blueberry', emoji: '🫐', category: 'Food' }, { name: 'melon', emoji: '🍈', category: 'Food' }, { name: 'cherries', emoji: '🍒', category: 'Food' },
      { name: 'peach', emoji: '🍑', category: 'Food' }, { name: 'mango', emoji: '🥭', category: 'Food' }, { name: 'pineapple', emoji: '🍍', category: 'Food' }, { name: 'coconut', emoji: '🥥', category: 'Food' },
      { name: 'kiwi', emoji: '🥝', category: 'Food' }, { name: 'tomato', emoji: '🍅', category: 'Food' }, { name: 'eggplant', emoji: '🍆', category: 'Food' }, { name: 'avocado', emoji: '🥑', category: 'Food' },
      { name: 'broccoli', emoji: '🥦', category: 'Food' }, { name: 'carrot', emoji: '🥕', category: 'Food' }, { name: 'corn', emoji: '🌽', category: 'Food' }, { name: 'chili', emoji: '🌶️', category: 'Food' },
      { name: 'cucumber', emoji: '🥒', category: 'Food' }, { name: 'potato', emoji: '🥔', category: 'Food' }, { name: 'sweet_potato', emoji: '🍠', category: 'Food' }, { name: 'croissant', emoji: '🥐', category: 'Food' },
      { name: 'bread', emoji: '🍞', category: 'Food' }, { name: 'baguette', emoji: '🥖', category: 'Food' }, { name: 'pretzel', emoji: '🥨', category: 'Food' }, { name: 'cheese', emoji: '🧀', category: 'Food' },
      { name: 'egg', emoji: '🥚', category: 'Food' }, { name: 'fried_egg', emoji: '🍳', category: 'Food' }, { name: 'pancakes', emoji: '🥞', category: 'Food' }, { name: 'bacon', emoji: '🥓', category: 'Food' },
      { name: 'hamburger', emoji: '🍔', category: 'Food' }, { name: 'fries', emoji: '🍟', category: 'Food' }, { name: 'pizza', emoji: '🍕', category: 'Food' }, { name: 'hotdog', emoji: '🌭', category: 'Food' },
      { name: 'sandwich', emoji: '🥪', category: 'Food' }, { name: 'taco', emoji: '🌮', category: 'Food' }, { name: 'burrito', emoji: '🌯', category: 'Food' }, { name: 'stew', emoji: '🍲', category: 'Food' },
      { name: 'ramen', emoji: '🍜', category: 'Food' }, { name: 'sushi', emoji: '🍣', category: 'Food' }, { name: 'bento', emoji: '🍱', category: 'Food' }, { name: 'curry', emoji: '🍛', category: 'Food' },
      { name: 'ice_cream', emoji: '🍦', category: 'Food' }, { name: 'shaved_ice', emoji: '🍧', category: 'Food' }, { name: 'cake', emoji: '🍰', category: 'Food' }, { name: 'birthday_cake', emoji: '🎂', category: 'Food' },
      { name: 'cupcake', emoji: '🧁', category: 'Food' }, { name: 'pie', emoji: '🥧', category: 'Food' }, { name: 'chocolate_bar', emoji: '🍫', category: 'Food' }, { name: 'candy', emoji: '🍬', category: 'Food' },
      { name: 'lollipop', emoji: '🍭', category: 'Food' }, { name: 'custard', emoji: '🍮', category: 'Food' }, { name: 'honey_pot', emoji: '🍯', category: 'Food' }, { name: 'coffee', emoji: '☕', category: 'Food' },
      { name: 'tea', emoji: '🍵', category: 'Food' }, { name: 'bubble_tea', emoji: '🧋', category: 'Food' }, { name: 'sake', emoji: '🍶', category: 'Food' }, { name: 'beer', emoji: '🍺', category: 'Food' },
      { name: 'beers', emoji: '🍻', category: 'Food' }, { name: 'clinking_glasses', emoji: '🥂', category: 'Food' }, { name: 'wine_glass', emoji: '🍷', category: 'Food' }, { name: 'cocktail', emoji: '🍸', category: 'Food' },
      { name: 'tropical_drink', emoji: '🍹', category: 'Food' }, { name: 'mate', emoji: '🧉', category: 'Food' }, { name: 'beverage_box', emoji: '🧃', category: 'Food' }, { name: 'milk_glass', emoji: '🥛', category: 'Food' },

      // Travel & Places
      { name: 'earth_africa', emoji: '🌍', category: 'Travel' }, { name: 'earth_americas', emoji: '🌎', category: 'Travel' }, { name: 'earth_asia', emoji: '🌏', category: 'Travel' }, { name: 'globe_with_meridians', emoji: '🌐', category: 'Travel' },
      { name: 'world_map', emoji: '🗺️', category: 'Travel' }, { name: 'japan', emoji: '🗾', category: 'Travel' }, { name: 'compass', emoji: '🧭', category: 'Travel' }, { name: 'mountain', emoji: '🏔️', category: 'Travel' },
      { name: 'snow_capped_mountain', emoji: '🏔️', category: 'Travel' }, { name: 'volcano', emoji: '🌋', category: 'Travel' }, { name: 'mount_fuji', emoji: '🗻', category: 'Travel' }, { name: 'camping', emoji: '🏕️', category: 'Travel' },
      { name: 'beach_with_umbrella', emoji: '🏖️', category: 'Travel' }, { name: 'desert', emoji: '🏜️', category: 'Travel' }, { name: 'island', emoji: '🏝️', category: 'Travel' }, { name: 'national_park', emoji: '🏞️', category: 'Travel' },
      { name: 'stadium', emoji: '🏟️', category: 'Travel' }, { name: 'classical_building', emoji: '🏛️', category: 'Travel' }, { name: 'building_construction', emoji: '🏗️', category: 'Travel' }, { name: 'brick', emoji: '🧱', category: 'Travel' },
      { name: 'houses', emoji: '🏘️', category: 'Travel' }, { name: 'derelict_house', emoji: '🏚️', category: 'Travel' }, { name: 'house', emoji: '🏠', category: 'Travel' }, { name: 'house_with_garden', emoji: '🏡', category: 'Travel' },
      { name: 'office', emoji: '🏢', category: 'Travel' }, { name: 'post_office', emoji: '🏣', category: 'Travel' }, { name: 'hospital', emoji: '🏥', category: 'Travel' }, { name: 'bank', emoji: '🏦', category: 'Travel' },
      { name: 'hotel', emoji: '🏨', category: 'Travel' }, { name: 'love_hotel', emoji: '🏩', category: 'Travel' }, { name: 'convenience_store', emoji: '🏪', category: 'Travel' }, { name: 'school', emoji: '🏫', category: 'Travel' },
      { name: 'department_store', emoji: '🏬', category: 'Travel' }, { name: 'factory', emoji: '🏭', category: 'Travel' }, { name: 'japanese_castle', emoji: '🏯', category: 'Travel' }, { name: 'castle', emoji: '🏰', category: 'Travel' },
      { name: 'wedding', emoji: '💒', category: 'Travel' }, { name: 'tokyo_tower', emoji: '🗼', category: 'Travel' }, { name: 'statue_of_liberty', emoji: '🗽', category: 'Travel' }, { name: 'church', emoji: '⛪', category: 'Travel' },
      { name: 'mosque', emoji: '🕌', category: 'Travel' }, { name: 'hindu_temple', emoji: '🛕', category: 'Travel' }, { name: 'synagogue', emoji: '🕍', category: 'Travel' }, { name: 'shinto_shrine', emoji: '⛩️', category: 'Travel' },
      { name: 'kaaba', emoji: '🕋', category: 'Travel' }, { name: 'fountain', emoji: '⛲', category: 'Travel' }, { name: 'tent', emoji: '⛺', category: 'Travel' }, { name: 'foggy', emoji: '🌁', category: 'Travel' },
      { name: 'night_with_stars', emoji: '🌃', category: 'Travel' }, { name: 'cityscape', emoji: '🏙️', category: 'Travel' }, { name: 'sunrise_over_mountains', emoji: '🌅', category: 'Travel' }, { name: 'sunrise', emoji: '🌅', category: 'Travel' },
      { name: 'city_sunset', emoji: '🌆', category: 'Travel' }, { name: 'sunset', emoji: '🌇', category: 'Travel' }, { name: 'bridge_at_night', emoji: '🌉', category: 'Travel' }, { name: 'hot_springs', emoji: '♨️', category: 'Travel' },
      { name: 'carousel_horse', emoji: '🎠', category: 'Travel' }, { name: 'ferris_wheel', emoji: '🎡', category: 'Travel' }, { name: 'roller_coaster', emoji: '🎢', category: 'Travel' }, { name: 'barber', emoji: '💈', category: 'Travel' },
      { name: 'circus_tent', emoji: '🎪', category: 'Travel' }, { name: 'locomotive', emoji: '🚂', category: 'Travel' }, { name: 'railway_car', emoji: '🚃', category: 'Travel' }, { name: 'bullet_train', emoji: '🚄', category: 'Travel' },
      { name: 'train', emoji: '🚆', category: 'Travel' }, { name: 'subway', emoji: '🚇', category: 'Travel' }, { name: 'light_rail', emoji: '🚈', category: 'Travel' }, { name: 'station', emoji: '🚉', category: 'Travel' },
      { name: 'tram', emoji: '🚊', category: 'Travel' }, { name: 'monorail', emoji: '🚝', category: 'Travel' }, { name: 'mountain_railway', emoji: '🚞', category: 'Travel' }, { name: 'bus', emoji: '🚌', category: 'Travel' },
      { name: 'oncoming_bus', emoji: '🚍', category: 'Travel' }, { name: 'trolleybus', emoji: '🚎', category: 'Travel' }, { name: 'minibus', emoji: '🚐', category: 'Travel' }, { name: 'ambulance', emoji: '🚑', category: 'Travel' },
      { name: 'fire_engine', emoji: '🚒', category: 'Travel' }, { name: 'police_car', emoji: '🚓', category: 'Travel' }, { name: 'taxi', emoji: '🚕', category: 'Travel' }, { name: 'car', emoji: '🚗', category: 'Travel' },
      { name: 'sport_utility_vehicle', emoji: '🚙', category: 'Travel' }, { name: 'delivery_truck', emoji: '🚚', category: 'Travel' }, { name: 'articulated_lurry', emoji: '🚛', category: 'Travel' }, { name: 'tractor', emoji: '🚜', category: 'Travel' },
      { name: 'bicycle', emoji: '🚲', category: 'Travel' }, { name: 'kick_scooter', emoji: '🛴', category: 'Travel' }, { name: 'motor_scooter', emoji: '🛵', category: 'Travel' }, { name: 'bus_stop', emoji: '🚏', category: 'Travel' },
      { name: 'motorway', emoji: '🛣️', category: 'Travel' }, { name: 'railway_track', emoji: '🛤️', category: 'Travel' }, { name: 'fuel_pump', emoji: '⛽', category: 'Travel' }, { name: 'police_car_light', emoji: '🚨', category: 'Travel' },
      { name: 'horizontal_traffic_light', emoji: '🚥', category: 'Travel' }, { name: 'vertical_traffic_light', emoji: '🚦', category: 'Travel' }, { name: 'construction', emoji: '🚧', category: 'Travel' }, { name: 'anchor', emoji: '⚓', category: 'Travel' },
      { name: 'sailboat', emoji: '⛵', category: 'Travel' }, { name: 'speedboat', emoji: '🚤', category: 'Travel' }, { name: 'passenger_ship', emoji: '🛳️', category: 'Travel' }, { name: 'ferry', emoji: '⛴️', category: 'Travel' },
      { name: 'ship', emoji: '🚢', category: 'Travel' }, { name: 'airplane', emoji: '✈️', category: 'Travel' }, { name: 'small_airplane', emoji: '🛩️', category: 'Travel' }, { name: 'airplane_departure', emoji: '🛫', category: 'Travel' },
      { name: 'airplane_arrival', emoji: '🛬', category: 'Travel' }, { name: 'seat', emoji: '💺', category: 'Travel' }, { name: 'helicopter', emoji: '🚁', category: 'Travel' }, { name: 'suspension_railway', emoji: '🚟', category: 'Travel' },
      { name: 'mountain_cableway', emoji: '🚠', category: 'Travel' }, { name: 'aerial_tramway', emoji: '🚡', category: 'Travel' }, { name: 'rocket', emoji: '🚀', category: 'Travel' }, { name: 'flying_saucer', emoji: '🛸', category: 'Travel' },
      { name: 'parachute', emoji: '🪂', category: 'Travel' }, { name: 'satellite', emoji: '🛰️', category: 'Travel' }, { name: 'bellhop_bell', emoji: '🛎️', category: 'Travel' }, { name: 'luggage', emoji: '🧳', category: 'Travel' },

      // Activities
      { name: 'soccer', emoji: '⚽', category: 'Activities' }, { name: 'basketball', emoji: '🏀', category: 'Activities' }, { name: 'football', emoji: '🏈', category: 'Activities' }, { name: 'baseball', emoji: '⚾', category: 'Activities' },
      { name: 'softball', emoji: '🥎', category: 'Activities' }, { name: 'tennis', emoji: '🎾', category: 'Activities' }, { name: 'volleyball', emoji: '🏐', category: 'Activities' }, { name: 'rugby_football', emoji: '🏉', category: 'Activities' },
      { name: 'frisbee', emoji: '🥏', category: 'Activities' }, { name: '8_ball', emoji: '🎱', category: 'Activities' }, { name: 'yoyo', emoji: '🪀', category: 'Activities' }, { name: 'table_tennis', emoji: '🏓', category: 'Activities' },
      { name: 'badminton', emoji: '🏸', category: 'Activities' }, { name: 'ice_hockey', emoji: '🏒', category: 'Activities' }, { name: 'field_hockey', emoji: '🏑', category: 'Activities' }, { name: 'lacrosse', emoji: '🥍', category: 'Activities' },
      { name: 'cricket_bat', emoji: '🏏', category: 'Activities' }, { name: 'goal_net', emoji: '🥅', category: 'Activities' }, { name: 'golf', emoji: '⛳', category: 'Activities' }, { name: 'kite', emoji: '🪁', category: 'Activities' },
      { name: 'archery', emoji: '🏹', category: 'Activities' }, { name: 'fishing_pole', emoji: '🎣', category: 'Activities' }, { name: 'diving_mask', emoji: '🤿', category: 'Activities' }, { name: 'boxing_glove', emoji: '🥊', category: 'Activities' },
      { name: 'martial_arts_uniform', emoji: '🥋', category: 'Activities' }, { name: 'running_shirt', emoji: '🎽', category: 'Activities' }, { name: 'skateboard', emoji: '🛹', category: 'Activities' }, { name: 'roller_skate', emoji: '🛼', category: 'Activities' },
      { name: 'sled', emoji: '🛷', category: 'Activities' }, { name: 'curling_stone', emoji: '🥌', category: 'Activities' }, { name: 'ski', emoji: '🎿', category: 'Activities' }, { name: 'snowboarder', emoji: '🏂', category: 'Activities' },
      { name: 'video_game', emoji: '🎮', category: 'Activities' }, { name: 'joystick', emoji: '🕹️', category: 'Activities' }, { name: 'slot_machine', emoji: '🎰', category: 'Activities' }, { name: 'game_die', emoji: '🎲', category: 'Activities' },
      { name: 'puzzle_piece', emoji: '🧩', category: 'Activities' }, { name: 'chess_pawn', emoji: '♟️', category: 'Activities' }, { name: 'performing_arts', emoji: '🎭', category: 'Activities' }, { name: 'art', emoji: '🎨', category: 'Activities' },
      { name: 'thread', emoji: '🧵', category: 'Activities' }, { name: 'yarn', emoji: '🧶', category: 'Activities' }, { name: 'musical_score', emoji: '🎼', category: 'Activities' }, { name: 'microphone', emoji: '🎤', category: 'Activities' },
      { name: 'headphones', emoji: '🎧', category: 'Activities' }, { name: 'saxophone', emoji: '🎷', category: 'Activities' }, { name: 'guitar', emoji: '🎸', category: 'Activities' }, { name: 'keyboard', emoji: '🎹', category: 'Activities' },
      { name: 'trumpet', emoji: '🎺', category: 'Activities' }, { name: 'violin', emoji: '🎻', category: 'Activities' }, { name: 'drums', emoji: '🥁', category: 'Activities' }, { name: 'banjo', emoji: '🪕', category: 'Activities' },
      { name: 'accordion', emoji: '🪗', category: 'Activities' }, { name: 'clapper_board', emoji: '🎬', category: 'Activities' }, { name: 'bow_and_arrow', emoji: '🏹', category: 'Activities' },

      // Objects
      { name: 'watch', emoji: '⌚', category: 'Objects' }, { name: 'iphone', emoji: '📱', category: 'Objects' }, { name: 'calling', emoji: '📲', category: 'Objects' }, { name: 'computer', emoji: '💻', category: 'Objects' },
      { name: 'keyboard', emoji: '⌨️', category: 'Objects' }, { name: 'mouse', emoji: '🖱️', category: 'Objects' }, { name: 'trackball', emoji: '🖲️', category: 'Objects' }, { name: 'joystick', emoji: '🕹️', category: 'Objects' },
      { name: 'clamp', emoji: '🗜️', category: 'Objects' }, { name: 'desktop_computer', emoji: '🖥️', category: 'Objects' }, { name: 'printer', emoji: '🖨️', category: 'Objects' }, { name: 'keyboard_alt', emoji: '⌨️', category: 'Objects' },
      { name: 'three_button_mouse', emoji: '🖱️', category: 'Objects' }, { name: 'floppy_disk', emoji: '💾', category: 'Objects' }, { name: 'cd', emoji: '💿', category: 'Objects' }, { name: 'dvd', emoji: '📀', category: 'Objects' },
      { name: 'videocassette', emoji: '📼', category: 'Objects' }, { name: 'camera', emoji: '📷', category: 'Objects' }, { name: 'camera_with_flash', emoji: '📸', category: 'Objects' }, { name: 'video_camera', emoji: '📹', category: 'Objects' },
      { name: 'movie_camera', emoji: '🎥', category: 'Objects' }, { name: 'film_projector', emoji: '📽️', category: 'Objects' }, { name: 'film_frames', emoji: '🎞️', category: 'Objects' }, { name: 'telephone_receiver', emoji: '📞', category: 'Objects' },
      { name: 'telephone', emoji: '☎️', category: 'Objects' }, { name: 'pager', emoji: '📟', category: 'Objects' }, { name: 'fax', emoji: '📠', category: 'Objects' }, { name: 'tv', emoji: '📺', category: 'Objects' },
      { name: 'radio', emoji: '📻', category: 'Objects' }, { name: 'studio_microphone', emoji: '🎙️', category: 'Objects' }, { name: 'level_slider', emoji: '🎚️', category: 'Objects' }, { name: 'control_knobs', emoji: '🎛️', category: 'Objects' },
      { name: 'compass', emoji: '🧭', category: 'Objects' }, { name: 'stopwatch', emoji: '⏱️', category: 'Objects' }, { name: 'timer_clock', emoji: '⏲️', category: 'Objects' }, { name: 'alarm_clock', emoji: '⏰', category: 'Objects' },
      { name: 'mantelpiece_clock', emoji: '🕰️', category: 'Objects' }, { name: 'hourglass_flowing_sand', emoji: '⏳', category: 'Objects' }, { name: 'hourglass', emoji: '⌛', category: 'Objects' }, { name: 'satellite_antenna', emoji: '📡', category: 'Objects' },
      { name: 'battery', emoji: '🔋', category: 'Objects' }, { name: 'electric_plug', emoji: '🔌', category: 'Objects' }, { name: 'bulb', emoji: '💡', category: 'Objects' }, { name: 'flashlight', emoji: '🔦', category: 'Objects' },
      { name: 'candle', emoji: '🕯️', category: 'Objects' }, { name: 'fire_extinguisher', emoji: '🧯', category: 'Objects' }, { name: 'oil_drum', emoji: '🛢️', category: 'Objects' }, { name: 'money_bag', emoji: '💰', category: 'Objects' },
      { name: 'coin', emoji: '🪙', category: 'Objects' }, { name: 'yen', emoji: '💴', category: 'Objects' }, { name: 'dollar', emoji: '💵', category: 'Objects' }, { name: 'euro', emoji: '💶', category: 'Objects' },
      { name: 'pound', emoji: '💷', category: 'Objects' }, { name: 'money_with_wings', emoji: '💸', category: 'Objects' }, { name: 'credit_card', emoji: '💳', category: 'Objects' }, { name: 'receipt', emoji: '🧾', category: 'Objects' },
      { name: 'chart', emoji: '💹', category: 'Objects' }, { name: 'hammer', emoji: '🔨', category: 'Objects' }, { name: 'axe', emoji: '🪓', category: 'Objects' }, { name: 'pick', emoji: '⛏️', category: 'Objects' },
      { name: 'hammer_and_pick', emoji: '⚒️', category: 'Objects' }, { name: 'hammer_and_wrench', emoji: '🛠️', category: 'Objects' }, { name: 'dagger', emoji: '🗡️', category: 'Objects' }, { name: 'crossed_swords', emoji: '⚔️', category: 'Objects' },
      { name: 'pistol', emoji: '🔫', category: 'Objects' }, { name: 'boomerang', emoji: '🪃', category: 'Objects' }, { name: 'shield', emoji: '🛡️', category: 'Objects' }, { name: 'wrench', emoji: '🔧', category: 'Objects' },
      { name: 'nut_and_bolt', emoji: '🔩', category: 'Objects' }, { name: 'gear', emoji: '⚙️', category: 'Objects' }, { name: 'clamp_alt', emoji: '🗜️', category: 'Objects' }, { name: 'balance_scale', emoji: '⚖️', category: 'Objects' },
      { name: 'white_cane', emoji: '🦯', category: 'Objects' }, { name: 'link', emoji: '🔗', category: 'Objects' }, { name: 'chains', emoji: '⛓️', category: 'Objects' }, { name: 'hook', emoji: '🪝', category: 'Objects' },
      { name: 'toolbox', emoji: '🧰', category: 'Objects' }, { name: 'magnet', emoji: '🧲', category: 'Objects' }, { name: 'ladder', emoji: '🪜', category: 'Objects' }, { name: 'alembic', emoji: '⚗️', category: 'Objects' },
      { name: 'test_tube', emoji: '🧪', category: 'Objects' }, { name: 'petri_dish', emoji: '🧫', category: 'Objects' }, { name: 'dna', emoji: '🧬', category: 'Objects' }, { name: 'microscope', emoji: '🔬', category: 'Objects' },
      { name: 'telescope', emoji: '🔭', category: 'Objects' }, { name: 'satellite_alt', emoji: '🛰️', category: 'Objects' }, { name: 'syringe', emoji: '💉', category: 'Objects' }, { name: 'drop_of_blood', emoji: '🩸', category: 'Objects' },
      { name: 'pill', emoji: '💊', category: 'Objects' }, { name: 'adhesive_bandage', emoji: '🩹', category: 'Objects' }, { name: 'stethoscope', emoji: '🩺', category: 'Objects' }, { name: 'door', emoji: '🚪', category: 'Objects' },
      { name: 'mirror', emoji: '🪞', category: 'Objects' }, { name: 'window', emoji: '🪟', category: 'Objects' }, { name: 'bed', emoji: '🛌', category: 'Objects' }, { name: 'couch_and_lamp', emoji: '🛋️', category: 'Objects' },
      { name: 'chair', emoji: '🪑', category: 'Objects' }, { name: 'toilet', emoji: '🚽', category: 'Objects' }, { name: 'plunger', emoji: '🪠', category: 'Objects' }, { name: 'shower', emoji: '🚿', category: 'Objects' },
      { name: 'bathtub', emoji: '🛀', category: 'Objects' }, { name: 'mouse_trap', emoji: '🪤', category: 'Objects' }, { name: 'razor', emoji: '🪒', category: 'Objects' }, { name: 'lotion_bottle', emoji: '🧴', category: 'Objects' },
      { name: 'safety_pin', emoji: '🧷', category: 'Objects' }, { name: 'broom', emoji: '🧹', category: 'Objects' }, { name: 'basket', emoji: '🧺', category: 'Objects' }, { name: 'roll_of_paper', emoji: '🧻', category: 'Objects' },
      { name: 'soap', emoji: '🧼', category: 'Objects' }, { name: 'sponge', emoji: '🧽', category: 'Objects' }, { name: 'bucket', emoji: '🪣', category: 'Objects' }, { name: 'toothbrush', emoji: '🪥', category: 'Objects' },

      // Symbols
      { name: 'atm', emoji: '🏧' }, { name: 'put_litter_in_its_place', emoji: '🚮' }, { name: 'potable_water', emoji: '🚰' }, { name: 'wheelchair', emoji: '♿' },
      { name: 'mens', emoji: '🚹' }, { name: 'womens', emoji: '🚺' }, { name: 'restroom', emoji: '🚻' }, { name: 'baby_symbol', emoji: '🚼' },
      { name: 'wc', emoji: '🚾' }, { name: 'passport_control', emoji: '🛂' }, { name: 'customs', emoji: '🛃' }, { name: 'baggage_reclaim', emoji: '🛄' },
      { name: 'left_luggage', emoji: '🛅' }, { name: 'warning', emoji: '⚠️' }, { name: 'children_crossing', emoji: '🚸' }, { name: 'no_entry', emoji: '⛔' },
      { name: 'prohibited', emoji: '🚫' }, { name: 'no_bicycles', emoji: '🚳' }, { name: 'no_smoking', emoji: '🚭' }, { name: 'no_littering', emoji: '🚯' },
      { name: 'non_potable_water', emoji: '🚱' }, { name: 'no_pedestrians', emoji: '🚷' }, { name: 'no_mobile_phones', emoji: '📵' }, { name: 'underage', emoji: '🔞' },
      { name: 'radioactive', emoji: '☢️' }, { name: 'biohazard', emoji: '☣️' }, { name: 'arrow_up', emoji: '⬆️' }, { name: 'arrow_upper_right', emoji: '↗️' },
      { name: 'arrow_right', emoji: '➡️' }, { name: 'arrow_lower_right', emoji: '↘️' }, { name: 'arrow_down', emoji: '⬇️' }, { name: 'arrow_lower_left', emoji: '↙️' },
      { name: 'arrow_left', emoji: '⬅️' }, { name: 'arrow_upper_left', emoji: '↖️' }, { name: 'up_down_arrow', emoji: '↕️' }, { name: 'left_right_arrow', emoji: '↔️' },
      { name: 'leftwards_arrow_with_hook', emoji: '↩️' }, { name: 'rightwards_arrow_with_hook', emoji: '↪️' }, { name: 'arrow_heading_up', emoji: '⤴️' }, { name: 'arrow_heading_down', emoji: '⤵️' },
      { name: 'refresh', emoji: '🔄' }, { name: 'back', emoji: '🔙' }, { name: 'on', emoji: '🔛' }, { name: 'soon', emoji: '🔜' },
      { name: 'top', emoji: '🔝' }, { name: 'place_of_worship', emoji: '🛐' }, { name: 'atom_symbol', emoji: '⚛️' }, { name: 'om', emoji: '🕉️' },
      { name: 'star_of_david', emoji: '✡️' }, { name: 'wheel_of_dharma', emoji: '☸️' }, { name: 'yin_yang', emoji: '☯️' }, { name: 'latin_cross', emoji: '✝️' },
      { name: 'orthodox_cross', emoji: '☦️' }, { name: 'star_and_crescent', emoji: '☪️' }, { name: 'peace_symbol', emoji: '☮️' }, { name: 'menorah', emoji: '🕯️' },
      { name: 'six_pointed_star', emoji: '🔯' }, { name: 'hamsa', emoji: '🪬' }, { name: 'aries', emoji: '♈' }, { name: 'taurus', emoji: '♉' },
      { name: 'gemini', emoji: '♊' }, { name: 'cancer', emoji: '♋' }, { name: 'leo', emoji: '♌' }, { name: 'virgo', emoji: '♍' },
      { name: 'libra', emoji: '♎' }, { name: 'scorpio', emoji: '♏' }, { name: 'sagittarius', emoji: '♐' }, { name: 'capricorn', emoji: '♑' },
      { name: 'aquarius', emoji: '♒' }, { name: 'pisces', emoji: '♓' }, { name: 'ophiuchus', emoji: '⛎' }, { name: 'shuffle', emoji: '🔀' },
      { name: 'repeat', emoji: '🔁' }, { name: 'repeat_one', emoji: '🔂' }, { name: 'play', emoji: '▶️' }, { name: 'fast_forward', emoji: '⏩' },
      { name: 'next_track', emoji: '⏭️' }, { name: 'play_pause', emoji: '⏯️' }, { name: 'backward', emoji: '◀️' }, { name: 'rewind', emoji: '⏪' },
      { name: 'previous_track', emoji: '⏮️' }, { name: 'up_button', emoji: '🔼' }, { name: 'double_up_button', emoji: '⏫' }, { name: 'down_button', emoji: '🔽' },
      { name: 'double_down_button', emoji: '⏬' }, { name: 'pause', emoji: '⏸️' }, { name: 'stop', emoji: '⏹️' }, { name: 'record', emoji: '⏺️' },
      { name: 'eject', emoji: '⏏️' }, { name: 'cinema', emoji: '🎦' }, { name: 'low_brightness', emoji: '🔅' }, { name: 'high_brightness', emoji: '🔆' },
      { name: 'antenna_bars', emoji: '📶' }, { name: 'vibration_mode', emoji: '📳' }, { name: 'mobile_phone_off', emoji: '📴' }, { name: 'female_sign', emoji: '♀️' },
      { name: 'male_sign', emoji: '♂️' }, { name: 'medical_symbol', emoji: '⚕️' }, { name: 'infinity', emoji: '♾️' }, { name: 'recycle', emoji: '♻️' },
      { name: 'fleur_de_lis', emoji: '⚜️' }, { name: 'trident', emoji: '🔱' }, { name: 'name_badge', emoji: '📛' }, { name: 'beginner', emoji: '🔰' },
      { name: 'o_button_blood_type', emoji: '⭕' }, { name: 'check_mark_button', emoji: '✅' }, { name: 'check_mark', emoji: '✔️' }, { name: 'cross_mark', emoji: '❌' },
      { name: 'cross_mark_button', emoji: '❎' }, { name: 'curly_loop', emoji: '➰' }, { name: 'double_curly_loop', emoji: '➿' }, { name: 'part_alternation_mark', emoji: '〽️' },
      { name: 'eight_spoked_asterisk', emoji: '✳️' }, { name: 'eight_pointed_black_star', emoji: '✴️' }, { name: 'sparkle', emoji: '❇️' }, { name: 'copyright', emoji: '©️' },
      { name: 'registered', emoji: '®️' }, { name: 'tm', emoji: '™️' }, { name: 'plus', emoji: '➕' }, { name: 'minus', emoji: '➖' },
      { name: 'multiply', emoji: '✖️' }, { name: 'divide', emoji: '➗' }, { name: 'heavy_equals_sign', emoji: '🟰' }, { name: 'question', emoji: '❓' },
      { name: 'grey_question', emoji: '❔' }, { name: 'grey_exclamation', emoji: '❕' }, { name: 'exclamation', emoji: '❗' }, { name: 'wavy_dash', emoji: '〰️' },
      { name: 'exchange', emoji: '💱' }, { name: 'dollar_sign', emoji: '💲' }, { name: 'medical', emoji: '⚕️' },

      // Flags
      { name: 'checkered_flag', emoji: '🏁' }, { name: 'triangular_flag', emoji: '🚩' }, { name: 'crossed_flags', emoji: '🎌' }, { name: 'black_flag', emoji: '🏴' },
      { name: 'white_flag', emoji: '🏳️' }, { name: 'rainbow_flag', emoji: '🏳️‍🌈' }, { name: 'transgender_flag', emoji: '🏳️‍⚧️' }, { name: 'pirate_flag', emoji: '🏴‍☠️' },
      { name: 'india', emoji: '🇮🇳' }, { name: 'usa', emoji: '🇺🇸' }, { name: 'uk', emoji: '🇬🇧' }, { name: 'canada', emoji: '🇨🇦' },
      { name: 'australia', emoji: '🇦🇺' }, { name: 'germany', emoji: '🇩🇪' }, { name: 'france', emoji: '🇫🇷' }, { name: 'italy', emoji: '🇮🇹' },
      { name: 'spain', emoji: '🇪🇸' }, { name: 'brazil', emoji: '🇧🇷' }, { name: 'russia', emoji: '🇷🇺' }, { name: 'japan', emoji: '🇯🇵' },
      { name: 'china', emoji: '🇨🇳' }, { name: 'south_korea', emoji: '🇰🇷' }, { name: 'mexico', emoji: '🇲🇽' }, { name: 'turkey', emoji: '🇹🇷' },
      { name: 'argentina', emoji: '🇦🇷' }, { name: 'netherlands', emoji: '🇳🇱' }, { name: 'switzerland', emoji: '🇨🇭' }, { name: 'sweden', emoji: '🇸🇪' },
      { name: 'norway', emoji: '🇳🇴' }, { name: 'denmark', emoji: '🇩🇰' }, { name: 'finland', emoji: '🇫🇮' }, { name: 'portugal', emoji: '🇵🇹' },
      { name: 'ireland', emoji: '🇮🇪' }, { name: 'greece', emoji: '🇬🇷' }, { name: 'egypt', emoji: '🇪🇬' }, { name: 'south_africa', emoji: '🇿🇦' },
      { name: 'nigeria', emoji: '🇳🇬' }, { name: 'saudi_arabia', emoji: '🇸🇦' }, { name: 'uae', emoji: '🇦🇪' }, { name: 'israel', emoji: '🇮🇱' },
      { name: 'singapore', emoji: '🇸🇬' }, { name: 'malaysia', emoji: '🇲🇾' }, { name: 'thailand', emoji: '🇹🇭' }, { name: 'vietnam', emoji: '🇻🇳' },
      { name: 'indonesia', emoji: '🇮🇩' }, { name: 'philippines', emoji: '🇵🇭' }, { name: 'new_zealand', emoji: '🇳🇿' }, { name: 'united_nations', emoji: '🇺🇳' },
      { name: 'european_union', emoji: '🇪🇺' },
    ].filter(item => item.name.toLowerCase().includes(query.toLowerCase())).slice(0, 200);
  },

  render: () => {
    let component: any;
    let popup: any;

    return {
      onStart: (props: any) => {
        component = new ReactRenderer(MentionList, {
          props,
          editor: props.editor,
        });

        if (!props.clientRect) {
          return;
        }

        popup = tippy('body', {
          getReferenceClientRect: props.clientRect,
          appendTo: () => document.body,
          content: component.element,
          showOnCreate: true,
          interactive: true,
          trigger: 'manual',
          placement: 'bottom-start',
        });
      },

      onUpdate(props: any) {
        component.updateProps(props);

        if (!props.clientRect || !popup) {
          return;
        }

        popup[0].setProps({
          getReferenceClientRect: props.clientRect,
        });
      },

      onKeyDown(props: any) {
        if (props.event.key === 'Escape') {
          popup?.[0]?.hide();
          return true;
        }

        return component.ref?.onKeyDown(props);
      },

      onExit() {
        if (popup) {
          popup[0].destroy();
        }
        component.destroy();
      },
    };
  },
};
