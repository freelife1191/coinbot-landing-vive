import { ImageResponse } from 'next/og'
 
export const runtime = 'edge'
 
export const alt = '코인봇 스튜디오 - AI 코인 매매봇 플랫폼'
export const contentType = 'image/png'
export const size = {
  width: 1200,
  height: 630,
}
 
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px',
          position: 'relative',
        }}
      >
        {/* Background pattern */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `
              linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            opacity: 0.3,
          }}
        />
        
        {/* Logo */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '40px',
          }}
        >
          <div
            style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '32px',
              color: 'white',
            }}
          >
            📈
          </div>
          <span
            style={{
              fontSize: '48px',
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 0%, #ff6b47 100%)',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            코인봇 스튜디오
          </span>
        </div>
        
        {/* Main title */}
        <h1
          style={{
            fontSize: '64px',
            fontWeight: 'bold',
            color: 'white',
            textAlign: 'center',
            marginBottom: '24px',
            lineHeight: 1.2,
          }}
        >
          전략은 AI에게, 실행은 자동으로
        </h1>
        
        {/* Subtitle */}
        <p
          style={{
            fontSize: '32px',
            color: '#9ca3af',
            textAlign: 'center',
            marginBottom: '40px',
            maxWidth: '800px',
          }}
        >
          나만의 AI 코인 매매봇을 만들고, 구독하고, 수익을 공유하는 올인원 플랫폼
        </p>
        
        {/* Features */}
        <div
          style={{
            display: 'flex',
            gap: '40px',
            marginTop: '40px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span style={{ fontSize: '36px', color: '#6366f1' }}>🤖</span>
            <span style={{ fontSize: '20px', color: 'white' }}>AI 전략</span>
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span style={{ fontSize: '36px', color: '#8b5cf6' }}>📊</span>
            <span style={{ fontSize: '20px', color: 'white' }}>자동매매</span>
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span style={{ fontSize: '36px', color: '#ff6b47' }}>💰</span>
            <span style={{ fontSize: '20px', color: 'white' }}>수익 공유</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
