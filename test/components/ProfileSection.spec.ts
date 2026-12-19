// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import ProfileSection from '~/components/sections/ProfileSection.vue'
import { mountComponent } from './harness'

describe('ProfileSection', () => {
  it('renders the education, languages, soft skills and interests lists', () => {
    const wrapper = mountComponent(ProfileSection)
    expect(wrapper.findAll('ol > li')).toHaveLength(3)
    expect(wrapper.findAll('li').length).toBeGreaterThan(3 + 8)
    expect(wrapper.text()).toContain('profileSection.softSkills.7')
    expect(wrapper.text()).toContain('profileSection.interests.5')
  })
})
