export type SocialLinkId = 'instagram' | 'googleMaps' | 'address' | 'wolt' | 'review'

export type SocialLink = {
  id: SocialLinkId
  label: string
  url: string | null  // null = "not available yet" → opens unavailable modal
  icon: string        // lucide-vue-next component name
}

export const links: SocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/banhmimalum.praha?igshid=MWQ2ODkyMjM%3D',
    icon: 'Instagram',
  },
  {
    id: 'googleMaps',
    label: 'Google Maps',
    url: 'https://www.google.com/maps/place/B%C3%A1nh+M%C3%AC+M%C3%A1+L%C3%BAm/@50.0020124,14.4694725,738m/data=!3m2!1e3!4b1!4m16!1m9!4m8!1m0!1m6!1m2!1s0x470b91e3f397c39f:0x743e97acfdac7edf!2zQsOhbmggTcOsIE3DoSBMw7ptLCBMaWJ1xaFza8OhLCAxNDIgMDAgUHJhaGEtTGlidcWhLVNBUEE!2m2!1d14.4720474!2d50.0020124!3m5!1s0x470b91e3f397c39f:0x743e97acfdac7edf!8m2!3d50.0020124!4d14.4720474!16s%2Fg%2F11nnv_vfpr?entry=ttu&g_ep=EgoyMDI2MDUxMy4wIKXMDSoASAFQAw%3D%3D',
    icon: 'MapPin',
  },
  {
    id: 'address',
    label: 'Libušská 319/126, Praha-Libuš · SAPA',
    url: 'https://www.google.com/maps/place/B%C3%A1nh+M%C3%AC+M%C3%A1+L%C3%BAm/@50.0020124,14.4694725,738m/data=!3m2!1e3!4b1!4m16!1m9!4m8!1m0!1m6!1m2!1s0x470b91e3f397c39f:0x743e97acfdac7edf!2zQsOhbmggTcOsIE3DoSBMw7ptLCBMaWJ1xaFza8OhLCAxNDIgMDAgUHJhaGEtTGlidcWhLVNBUEE!2m2!1d14.4720474!2d50.0020124!3m5!1s0x470b91e3f397c39f:0x743e97acfdac7edf!8m2!3d50.0020124!4d14.4720474!16s%2Fg%2F11nnv_vfpr?entry=ttu&g_ep=EgoyMDI2MDUxMy4wIKXMDSoASAFQAw%3D%3D',
    icon: 'MapPin',
  },
  {
    id: 'wolt',
    label: 'Wolt',
    url: null,  // not available yet — update this field when the venue URL is known
    icon: 'ShoppingBag',
  },
  {
    id: 'review',
    label: 'Hodnocení',
    url: null,  // not available yet — update this field when the review URL is known
    icon: 'Star',
  },
]

export const linksById = Object.fromEntries(
  links.map(l => [l.id, l])
) as Record<SocialLinkId, SocialLink>
