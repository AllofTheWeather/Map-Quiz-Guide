import styled from 'styled-components'
import type { Location } from '../../data/locations'

const PopupContent = styled.div`
  max-width: 280px;
  max-height: 400px;
  overflow-y: auto;
`

const PopupTitle = styled.h3`
  margin: 0 0 0.5rem 0;
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.text};
`

const PopupImage = styled.img`
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 0.5rem;
  margin-bottom: 0.5rem;
`

const PopupDescription = styled.p`
  margin: 0 0 0.5rem 0;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.4;
`

const FunFact = styled.p`
  margin: 0;
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.primary};
  font-style: italic;
  line-height: 1.4;
`

interface MarkerPopupProps {
  location: Location
}

export default function MarkerPopup({ location }: MarkerPopupProps) {
  return (
    <PopupContent>
      <PopupTitle>{location.title}</PopupTitle>
      <PopupImage src={location.image} alt={location.title} />
      <PopupDescription>{location.description}</PopupDescription>
      <FunFact>Fun fact: {location.funFact}</FunFact>
    </PopupContent>
  )
}
