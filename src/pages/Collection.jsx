import React, { useState } from 'react'
import styled from 'styled-components'

const CollectionContainer = styled.div`
  margin-top: 80px;
  padding: 40px 0;
`

const SectionTitle = styled.h1`
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 40px;
  color: #333;
`



const CollectionGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
`

const CollectionCard = styled.div`
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
  }
`

const CardImage = styled.div`
  height: 250px;
  background-image: url(${props => props.image});
  background-size: cover;
  background-position: center;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to bottom, transparent 60%, rgba(0, 0, 0, 0.7));
  }
`

const CardInfo = styled.div`
  padding: 20px;
`

const CardTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 10px;
  color: #333;
`

const CardDescription = styled.p`
  color: #666;
  font-size: 0.9rem;
  line-height: 1.5;
  margin-bottom: 15px;
`

const CardMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8rem;
  color: #999;
`

const Pagination = styled.div`
  max-width: 1200px;
  margin: 40px auto 0;
  padding: 0 20px;
  display: flex;
  justify-content: center;
  gap: 10px;
`

const PaginationButton = styled.button`
  padding: 8px 16px;
  border: 1px solid #ddd;
  background-color: ${props => props.active ? '#d4af37' : '#fff'};
  color: ${props => props.active ? '#fff' : '#333'};
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover:not(:disabled) {
    background-color: ${props => props.active ? '#c09a26' : '#f5f5f5'};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

const Collection = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 12

  const collections = [
 
    {
      id: 1,
      title: '卢舍那佛',
      description: '卢舍那佛，头顶华盖，额头正中有圆形白毫，两眼微微下视，嘴角有蝌蚪状胡须，身着祥纹袈裟，持说法印，结跏趺坐于仰覆莲座上。',
      image: '/image/506-2.jpg'
    },
    {
      id: 2,
      title: '怒目金刚',
      description: '水陆庵二十四神将之一，面部表情威严愤怒，怒目圆睁，头发竖起，身穿铠甲，手持法器，尽显守护佛法的威猛气势，是明代彩塑中极具震撼力的作品',
      image: '/image/5012.jpg'
    },
    {
      id: 3,
      title: '神将威仪',
      description: '水陆庵二十四诸天彩塑像，天王形象威猛，手持法器，身披铠甲，表情严肃，守护着佛国世界，体现了明代工匠高超的雕塑技艺。。',

      image: '/image/77.jpg'
    },
    {
      id: 4,
      title: '天王镇守',
      description: '水陆庵二十四神将泥塑，造型夸张生动，怒发冲冠，双眼圆睁，三面四臂，身穿铠甲，手持兵器，细节刻画入微，尽显神将的威严与力量。。',

      image: '/image/88.jpg'
    },
    {
      id: 5,
      title: '笑口常开弥勒佛',
      description: '水陆庵大雄宝殿内的弥勒佛像，面带笑容，大腹便便，手持佛珠，象征着宽容与快乐，其上方匾额“笑口常开”与佛像相呼应，传递着乐观豁达的生活态度',

      image: '/image/509.jpg'
    },
    {
      id: 6,
      title: '慈悲凝望',
      description: '这尊观音菩萨像面容宁静祥和，眉眼低垂，仿佛在默默凝视众生。其衣纹流畅自然，姿态端庄优雅，展现了明代泥塑艺术的精湛技艺。作为水陆庵的代表性塑像之一，它不仅承载着深厚宗教内涵，更是一件极具审美价值的艺术珍品。',

      image: '/image/0.jpg'
    },
    {
      id: 7,
      title: '威震金刚',
      description: '造型夸张威猛，怒发冲冠，双眼圆睁，多臂持法器，身穿铠甲。这些神将塑像位于大殿南北两壁下方，每尊高约150厘米，是守护佛法的强力护法神，其生动形象和强烈气势给人以深刻印象',
      image: '/image/2.jpg'
    },
    {
      id: 8,
      title: '伏虎罗汉',
      description: '这尊塑像刻画了一位身披袈裟、袒露胸膛的罗汉，身旁伴有一只老虎。罗汉面部表情严肃，肌肉线条分明，老虎则形态生动，似已被驯服。此类塑像生动展现了佛教故事中罗汉降伏猛兽的场景',
      image: '/image/43.jpg'
    },
    {
      id: 9,
      title: '地藏颜慈',
      description: '这尊地藏菩萨像端坐于莲台之上，面容慈悲安详，身后有背光装饰。地藏菩萨在佛教中以“地狱不空，誓不成佛”的大愿著称，这尊塑像通过柔和的线条和沉静的神态，很好地传达了其慈悲为怀、救度众生的精神内涵。',
      image: '/image/80.jpg'
      } ,
    {
      id: 10,
      title: '千手观音',
      description: '这是水陆庵著名的千手千眼观音菩萨塑像，其多臂向四周伸展，每只手中心均有一眼，象征观音菩萨法力无边，能普度众生。塑像背后还有精美的背光和装饰，整体造型宏伟壮观，是明代壁塑艺术的杰出代表。',

      image: '/image/5.jpg'
    },
    {
      id: 11,
      title: '佛陀说法',
      description: '这尊释迦牟尼佛像面容庄严，神态安详，右手施无畏印，左手持衣角，仿佛正在向众生宣讲佛法。其身后是繁复精美的背光和众多小佛像，营造出庄严肃穆的宗教氛围，展现了佛陀的智慧与慈悲',
  
      image: '/image/55.jpg'
    },
    {
      id: 12,
      title: '莲台释迦',
      description: '这尊佛像为水陆庵大雄宝殿核心塑像，是明代彩塑艺术的巅峰之作。其面容宁静祥和，双目微闭，双手结说法印，端坐于莲花宝座之上，周身环绕繁复精美的壁塑背景，包括盛开的莲花、飞天、瑞兽及诸佛菩萨，构成一幅宏伟的佛教宇宙图景。',

      image: '/image/661.jpg'
    }
  ]
  
  // 分页逻辑
  const totalPages = Math.ceil(collections.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentCollections = collections.slice(startIndex, endIndex)

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  // 类别映射
  const categoryMap = {
    mural: '壁画',
    statue: '雕塑',
    manuscript: '文书',
    artifact: '文物'
  }

  return (
    <CollectionContainer>
      <SectionTitle>藏品欣赏</SectionTitle>
      <CollectionGrid>
        {currentCollections.map(item => (
          <CollectionCard key={item.id}>
            <CardImage image={item.image} />
            <CardInfo>
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
              <CardMeta>
                <span>{categoryMap[item.category]}</span>
                <span>{item.period}</span>
              </CardMeta>
            </CardInfo>
          </CollectionCard>
        ))}
      </CollectionGrid>
      {totalPages > 1 && (
        <Pagination>
          <PaginationButton 
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            上一页
          </PaginationButton>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <PaginationButton
              key={page}
              active={currentPage === page}
              onClick={() => handlePageChange(page)}
            >
              {page}
            </PaginationButton>
          ))}
          <PaginationButton 
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            下一页
          </PaginationButton>
        </Pagination>
      )}
    </CollectionContainer>
  )
}

export default Collection