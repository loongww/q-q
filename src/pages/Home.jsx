import React, { useState, useEffect, useRef } from 'react'
import styled from 'styled-components'
import { Link } from 'react-router-dom'

const HomeContainer = styled.div`
  margin-top: 80px;
`

const HeroSection = styled.section`
  position: relative;
  height: 80vh;
  min-height: 600px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: #fff;
`

const HeroBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: -1;
`

const BackgroundLayer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: url(${props => props.image});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: ${props => props.active ? 1 : 0};
  transition: opacity 1s ease-in-out;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
  }
`

const HeroContent = styled.div`
  max-width: 800px;
  padding: 0 20px;
  animation: fadeIn 1s ease-out;
`

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  margin-bottom: 20px;
  color: #fff;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 30px;
  color: #f0f0f0;
  text-shadow: 0 2px 5px rgba(0, 0, 0, 0.5);
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`

const ButtonGroup = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`

const FeatureSection = styled.section`
  padding: 60px 0;
  background-color: #fff;
`

const FeatureGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
`

const FeatureCard = styled.div`
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 30px;
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
  }
`

const FeatureIcon = styled.div`
  width: 100%;
  height: 200px;
  background-color: ${props => props.image ? 'transparent' : '#f0e6d2'};
  background-image: ${props => props.image ? `url(${props.image})` : 'none'};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  font-size: 2rem;
  color: ${props => props.image ? '#fff' : '#d4af37'};
  opacity: 0.8;
  transition: opacity 0.3s ease;
  
  &:hover {
    opacity: 1;
  }
`

const FeatureTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 15px;
  color: #333;
`

const FeatureDescription = styled.p`
  color: #666;
  line-height: 1.6;
`

const CollectionPreview = styled.section`
  padding: 60px 0;
  background-color: #f9f9f9;
`

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2.2rem;
  margin-bottom: 40px;
  color: #333;
`

const CollectionGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 25px;
`

const CollectionCard = styled.div`
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`

const CollectionImage = styled.div`
  height: 200px;
  background-image: url(${props => props.image});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: 0.8;
  transition: opacity 0.3s ease;
  
  &:hover {
    opacity: 1;
  }
`

const CollectionInfo = styled.div`
  padding: 15px;
`

const CollectionName = styled.h4`
  font-size: 1.1rem;
  margin-bottom: 5px;
  color: #333;
`

const CollectionDescription = styled.p`
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 10px;
`

const ViewMore = styled.div`
  text-align: center;
  margin-top: 40px;
`

const NavigationButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(255, 255, 255, 0.3);
  border: 2px solid rgba(255, 255, 255, 0.5);
  color: #fff;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  font-size: 24px;
  cursor: pointer;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.5);
    border-color: rgba(255, 255, 255, 0.8);
    transform: translateY(-50%) scale(1.1);
  }
  
  &:active {
    transform: translateY(-50%) scale(0.95);
  }
  
  &:focus {
    outline: none;
  }
  
  @media (max-width: 768px) {
    width: 40px;
    height: 40px;
    font-size: 20px;
  }
`

const PrevButton = styled(NavigationButton)`
  left: 20px;
`

const NextButton = styled(NavigationButton)`
  right: 20px;
`

const Home = () => {
  const [scrollY, setScrollY] = useState(0)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const intervalRef = useRef(null)

  // 轮播图片路径数组
  const backgroundImages = [
    '/image/7001.jpg',
    '/image/7102.jpg',
    '/image/7103.jpg',
    '/image/7002.jpg'
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 移除自动轮播效果，只保留手动控制
  // 清理可能存在的计时器
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [])

  // 手动切换到下一张图片
  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      (prevIndex + 1) % backgroundImages.length
    )
  }

  // 手动切换到上一张图片
  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      (prevIndex - 1 + backgroundImages.length) % backgroundImages.length
    )
  }

  const collections = [
    {
      id: 1,
      name: '卢舍那佛',
      description: '卢舍那佛，头顶华盖，额头正中有圆形白毫，两眼微微下视，嘴角有蝌蚪状胡须，身着祥纹袈裟，持说法印，结跏趺坐于仰覆莲座上。',
      image: '/image/506-2.jpg'
    },
    {
      id: 2,
      name: '佛像雕塑',
      description: '精美的佛教造像，体现高超的雕刻技艺',
      image: '/image/504.jpg'
    },
    {
      id: 3,
      name: '明代彩塑群',
      description: '“五百罗汉渡海，千人听经图”等雕塑群呈现，用空间布局和造型细节讲经变故事，比文字更直观',
      image: '/image/7137.jpg'
    },
    {
      id: 4,
      name: '壁画故事',
      description: '生动的壁画故事，描绘佛教经典场景',
      image: '/image/7132.jpg'
    }
  ]

  return (
    <HomeContainer>
      <HeroSection style={{ transform: `translateY(${scrollY * 0.2}px)` }}>
        <HeroBackground>
          {backgroundImages.map((image, index) => (
            <BackgroundLayer 
              key={index} 
              image={image} 
              active={index === currentImageIndex} 
            />
          ))}
        </HeroBackground>
        <PrevButton onClick={prevImage}>‹</PrevButton>
        <NextButton onClick={nextImage}>›</NextButton>
        <HeroContent>
          <HeroTitle>水陆庵</HeroTitle>
          <HeroSubtitle>
            探索千年文化遗产，体验数字化艺术魅力
          </HeroSubtitle>
          <ButtonGroup>
            <Link to="/collection" className="btn">
              探索壁塑
            </Link>
            <Link to="/cave3d" className="btn btn-secondary">
              3D虚拟全景
            </Link>
          </ButtonGroup>
        </HeroContent>
      </HeroSection>
      <FeatureSection>
        <FeatureGrid>
          <FeatureCard>
            <FeatureIcon image="/image/501.jpg" />
            <FeatureTitle>文化遗产</FeatureTitle>
            <FeatureDescription>
              水陆庵是中国现存规模最大、保存最完整的明代壁塑艺术宝库之一，位于陕西省西安市蓝田县普化镇王顺山下
            </FeatureDescription>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon image="/image/500.jpg" />
            <FeatureTitle>BIM展示</FeatureTitle>
            <FeatureDescription>
              通过先进的数字化技术，将水陆庵文化遗产以全新的方式呈现，
              让更多人能够欣赏和了解这一瑰宝。
            </FeatureDescription>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon image="/image/7113.jpg" />
            <FeatureTitle>学术研究</FeatureTitle>
            <FeatureDescription>
            水陆庵现存3700余尊明代彩塑，融合佛教、儒道题材及民间传说，构成“显密圆融”的图像系统  
            提供丰富的学术资源和研究成果，
          </FeatureDescription>
</FeatureCard>
        </FeatureGrid>
      </FeatureSection>

      <CollectionPreview>
        <SectionTitle>精品藏品</SectionTitle>
        <CollectionGrid>
          {collections.map(item => (
            <CollectionCard key={item.id}>
              <CollectionImage image={item.image} />
              <CollectionInfo>
                <CollectionName>{item.name}</CollectionName>
                <CollectionDescription>{item.description}</CollectionDescription>
              </CollectionInfo>
            </CollectionCard>
          ))}
        </CollectionGrid>
        <ViewMore>
          <Link to="/collection" className="btn">
            查看更多藏品
          </Link>
        </ViewMore>
      </CollectionPreview>
    </HomeContainer>
  )
}

export default Home