import React, { useState, useEffect, useRef } from 'react'
import styled from 'styled-components'

const Cave3DContainer = styled.div`
  margin-top: 80px;
  padding: 40px 0;
`

const SectionTitle = styled.h1`
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 40px;
  color: #333;
`

const CaveSelection = styled.div`
  max-width: 1200px;
  margin: 0 auto 40px;
  padding: 0 20px;
`

const CaveGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
`

const CaveCard = styled.div`
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid ${props => props.active ? '#d4af37' : 'transparent'};
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
  }
`

const CaveImage = styled.div`
  height: 150px;
  background-image: url(${props => props.image});
  background-size: cover;
  background-position: center;
`

const CaveInfo = styled.div`
  padding: 15px;
  text-align: center;
`

const CaveName = styled.h3`
  font-size: 1rem;
  margin-bottom: 5px;
  color: #333;
`

const CavePeriod = styled.p`
  font-size: 0.8rem;
  color: #999;
`

const ViewerContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`

const ViewerHeader = styled.div`
  background-color: #f5f5f5;
  padding: 20px;
  border-bottom: 1px solid #ddd;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

const ViewerTitle = styled.h2`
  font-size: 1.5rem;
  color: #333;
`

const ControlButtons = styled.div`
  display: flex;
  gap: 10px;
`

const ControlButton = styled.button`
  padding: 8px 16px;
  border: 1px solid #ddd;
  background-color: #fff;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #f5f5f5;
  }
`

const ViewerContent = styled.div`
  position: relative;
  height: 600px;
  background-color: #000;
  display: flex;
  align-items: center;
  justify-content: center;
`

const ViewerPlaceholder = styled.div`
  text-align: center;
  color: #fff;
`

const VideoPlayer = styled.video`
  width: 100%;
  height: 100%;
  object-fit: cover;
`

const PlaceholderImage = styled.div`
  width: 400px;
  height: 300px;
  background-image: url(${props => props.image});
  background-size: cover;
  background-position: center;
  margin: 0 auto 20px;
  border-radius: 8px;
`

const PlaceholderText = styled.p`
  font-size: 1.1rem;
  margin-bottom: 20px;
`

const FeatureList = styled.ul`
  max-width: 600px;
  margin: 40px auto 0;
  padding: 0 20px;
  list-style: none;
`

const FeatureItem = styled.li`
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  padding: 15px;
  background-color: #f9f9f9;
  border-radius: 8px;
  
  &::before {
    content: '✨';
    margin-right: 15px;
    font-size: 1.2rem;
  }
`

const FeatureText = styled.p`
  color: #333;
  line-height: 1.5;
`

const Cave3D = () => {
  const [activeCave, setActiveCave] = useState(null)
  const [loading, setLoading] = useState(false)
  const videoRef = useRef(null)

  const caves = [
    {
      id: 1,
      name: 'BIM技术',
      description: '水陆庵全景视频，展示整体风貌',
      image: '/public/image/500.jpg',
      video: '/public/video/1.mp4'
    }
  ]

  const handleCaveSelect = (cave) => {
    setActiveCave(cave)
    setLoading(true)
    // 模拟视频加载过程
    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play()
      } else {
        videoRef.current.pause()
      }
    }
  }

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (!document.fullscreenElement) {
        videoRef.current.requestFullscreen().catch(err => {
          console.error(`Error attempting to enable fullscreen: ${err.message}`)
        })
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen()
        }
      }
    }
  }

  useEffect(() => {
    // 默认选择第一个洞窟
    if (caves.length > 0 && !activeCave) {
      setActiveCave(caves[0])
    }
  }, [caves, activeCave])

  return (
    <Cave3DContainer>
      <SectionTitle>3D虚拟全景</SectionTitle>
      <CaveSelection>
        <CaveGrid>
          {caves.map(cave => (
            <CaveCard 
              key={cave.id}
              active={activeCave?.id === cave.id}
              onClick={() => handleCaveSelect(cave)}
            >
              <CaveImage image={cave.image} />
              <CaveInfo>
                <CaveName>{cave.name}</CaveName>
                <CavePeriod>{cave.period}</CavePeriod>
              </CaveInfo>
            </CaveCard>
          ))}
        </CaveGrid>
      </CaveSelection>
      <ViewerContainer>
        <ViewerHeader>
          <ViewerTitle>{activeCave?.name || '请选择视'}</ViewerTitle>
          <ControlButtons>
            <ControlButton onClick={handlePlayPause}>播放/暂停</ControlButton>
            <ControlButton>音量调节</ControlButton>
            <ControlButton>清晰度</ControlButton>
            <ControlButton onClick={handleFullscreen}>全屏模式</ControlButton>
          </ControlButtons>
        </ViewerHeader>
        <ViewerContent>
          {activeCave ? (
            loading ? (
              <ViewerPlaceholder>
                <PlaceholderText>正在加载视频...</PlaceholderText>
              </ViewerPlaceholder>
            ) : (
              <>
                {activeCave.video ? (
                  <VideoPlayer
                    ref={videoRef}
                    src={activeCave.video}
                    controls
                    autoPlay
                    muted
                    loop
                  />
                ) : (
                  <ViewerPlaceholder>
                    <PlaceholderImage image={activeCave.image} />
                    <PlaceholderText>视频未上传</PlaceholderText>
                    <p>{activeCave.description}</p>
                    <p style={{ marginTop: '20px', fontSize: '0.9rem', opacity: 0.7 }}>
                      提示：请上传视频文件以替换此占位图
                    </p>
                  </ViewerPlaceholder>
                )}
              </>
            )
          ) : (
            <ViewerPlaceholder>
              <PlaceholderText>请从左侧选择一个视频开始体验</PlaceholderText>
            </ViewerPlaceholder>
          )}
        </ViewerContent>
      </ViewerContainer>
      <FeatureList>
        <FeatureItem>
          <FeatureText>
            <strong>沉浸式体验：</strong>通过视频技术，身临其境地感受水陆庵的艺术魅力
          </FeatureText>
        </FeatureItem>
        <FeatureItem>
          <FeatureText>
            <strong>高清细节：</strong>视频展示水陆庵精细细节，捕捉肉眼难以察觉的艺术精华
          </FeatureText>
        </FeatureItem>
        <FeatureItem>
          <FeatureText>
            <strong>自由控制：</strong>可调节播放、暂停、音量等，根据需要欣赏视频内容
          </FeatureText>
        </FeatureItem>
       
      </FeatureList>
    </Cave3DContainer>
  )
}

export default Cave3D