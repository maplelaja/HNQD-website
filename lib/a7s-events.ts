// A7s delegates clicks from the document. Keep native links and never pass their targets.
type Language = 'zh' | 'vi';

export function consultationLink(source: 'home' | 'service', language: Language, placement: 'hero' | 'content' | 'closing') {
  return {
    'data-a7s-event': source === 'home' ? 'home_contact_click' : 'service_contact_click',
    'data-a7s-prop-language': language,
    'data-a7s-prop-placement': placement,
  };
}

export function contactAction(language: Language, channel: 'phone' | 'email' | 'zalo', purpose: 'legal' | 'ai_legal' = 'legal') {
  return {
    'data-a7s-event': 'contact_click',
    'data-a7s-prop-language': language,
    'data-a7s-prop-channel': channel,
    'data-a7s-prop-purpose': purpose,
  };
}
