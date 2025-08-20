import { ImageResponse } from 'next/og'
 
export const runtime = 'edge'
 
export const contentType = 'image/png'
export const size = {
  width: 180,
  height: 180,
}
 
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '22px',
        }}
      >
        <span style={{ fontSize: '80px', color: 'white' }}>📈</span>
      </div>
    ),
    {
      ...size,
    }
  )
}
