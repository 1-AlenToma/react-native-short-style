import React, { useRef, useEffect } from 'react';
import { Animated } from 'react-native';
import { View, AnimatedView, SliderView, ProgressBar, FormItem, useLocalMemo } from "react-native-short-style"
import StateBuilder from 'react-smart-state';
import { Block } from './Block';
const colorCls = Object.keys({
    primary: '#007bff',
    secondary: '#6c757d',
    success: '#28a745',
    info: '#17a2b8',
    warning: '#ffc107',
    error: '#dc3545',
    dark: '#343a40',
})

function randomInt(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
export const MovingBall = () => {
    
    const ballSize = 50;
    const speed = 200; // pixels per second
    const updateInterval = 60; // min ms between updates

    const position = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;

    const state = StateBuilder({
        container: undefined as any,
        vx: speed,
        vy: speed,
        x: 0,
        y: 0,
        lastTime: 0,
        bacIndex: 0,
        sliderValue: speed
    }).timeout(1).build();
    const { locMem } = useLocalMemo(state);

    useEffect(() => {
        let animationFrame: any;
        if (state.container) {

            const animate = (time: number) => {
                if (!state.lastTime) state.lastTime = time;
                const delta = (time - state.lastTime) / 1000; // seconds

                if (time - state.lastTime >= updateInterval) {
                    let { x, y, vx, vy } = state;

                    // compute step from velocity & delta
                    x += vx * delta;
                    y += vy * delta;

                    // Bounce on edges
                    if (x + ballSize >= state.container.width) {
                        x = state.container.width - ballSize;
                        vx = -vx;
                    } else if (x <= 0) {
                        x = 0;
                        vx = -vx;
                    }

                    if (y + ballSize >= state.container.height) {
                        y = state.container.height - ballSize;
                        vy = -vy;
                    } else if (y <= 0) {
                        y = 0;
                        vy = -vy;
                    }
                    state.batch(() => {
                        state.vx = vx;
                        state.vy = vy;
                        state.x = x;
                        state.y = y;
                        state.lastTime = time;
                        state.bacIndex = x % 10 == 0 ? randomInt(0, colorCls.length - 1) : state.bacIndex

                        position.setValue({ x, y });
                    })
                }

                animationFrame = requestAnimationFrame(animate);
            };

            animationFrame = requestAnimationFrame(animate);
        }

        return () => {
            if (animationFrame !== undefined)
                cancelAnimationFrame(animationFrame)
        };
    }, [state.container]);

    const progress = Math.min(1, Math.max(0, (state.sliderValue - 100) / (2000 - 100)));
    return (
        <View
            css="bac-black fl-1 juc-center ali-center"
            onLayout={locMem(({ nativeEvent }) => {
                state.container = nativeEvent.layout;
            })}>
            <FormItem title="Speed" css="wi-200 op-0.9">
                <ProgressBar value={progress} speed={1000} />
                <SliderView
                    css="mat:30"
                    animationType="spring"
                    minimumValue={100}
                    value={state.sliderValue}
                    onValueChange={locMem((v) => state.sliderValue = state.vx = state.vy = v[0])}
                    maximumValue={2000}
                    step={50}
                    enableButtons={true} />
            </FormItem>
            <AnimatedView
                css={locMem(x => x.joinLeft("_abc to-0 le-0").baC(`.co-${colorCls[state.bacIndex]}`), state.bacIndex)}
                style={{
                    width: ballSize,
                    height: ballSize,
                    borderRadius: ballSize / 2,
                    ...position.getLayout(),
                }}
            />
        </View>
    );
}
